import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initializer for Gemini client to prevent crashes if key is missing on start
let genAiClient: GoogleGenAI | null = null;

function getTargetLanguage(targetLanguage?: string): string {
  const selectedLanguage = targetLanguage?.trim();
  return !selectedLanguage || selectedLanguage === "auto" ? "English" : selectedLanguage;
}

function getTargetLanguageInstruction(targetLanguage: string): string {
  const romanUrduInstruction =
    targetLanguage === "Roman Urdu"
      ? "\n- Roman Urdu MUST use English/Latin letters only. Never use Urdu script."
      : "";

  return `TARGET OUTPUT LANGUAGE: ${targetLanguage}
- Write every user-facing field strictly in ${targetLanguage}.
- Never switch to the transcript's language or any other language.
- Japanese is allowed only when ${targetLanguage} is Japanese.${romanUrduInstruction}`;
}

function getGenAI(): GoogleGenAI {
  if (!genAiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Warning: GEMINI_API_KEY is missing. Gemini requests will fail until configured.");
    }
    genAiClient = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAiClient;
}

/**
 * YouTube Metadata OEmbed Endpoint
 */
app.post("/api/youtube-info", async (req, res) => {
  try {
    const { videoId, youtubeUrl } = req.body;
    if (!videoId && !youtubeUrl) {
      return res.status(400).json({ error: "Missing videoId or youtubeUrl" });
    }

    const targetUrl = youtubeUrl || `https://www.youtube.com/watch?v=${videoId}`;
    const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(targetUrl)}&format=json`;

    const fetchResponse = await fetch(oembedUrl);
    if (fetchResponse.ok) {
      const data = await fetchResponse.json();
      return res.json({
        title: data.title || "YouTube Lecture",
        channelTitle: data.author_name || "YouTube Creator",
        thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      });
    }

    // Fallback if oEmbed fails
    res.json({
      title: "YouTube Lecture Video",
      channelTitle: "YouTube Creator",
      thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    });
  } catch (error) {
    console.error("Error fetching YouTube info:", error);
    res.json({
      title: "YouTube Video",
      channelTitle: "YouTube Channel",
      thumbnailUrl: req.body.videoId ? `https://img.youtube.com/vi/${req.body.videoId}/hqdefault.jpg` : "",
    });
  }
});

/**
 * Generate Complete Lecture Analysis & Flashcards using Gemini
 */
app.post("/api/generate-lecture", async (req, res) => {
  try {
    const { youtubeUrl, videoId, videoTitle, customTranscript, options } = req.body;

    const targetLanguage = getTargetLanguage(options?.targetLanguage);
    const focusArea = options?.focusArea || "comprehensive";
    const flashcardCount = options?.flashcardCount || 10;

    const ai = getGenAI();

    const systemInstruction = `You are an expert academic tutor, technical software analyst, and multilingual lecture summarizer.
Your highest priority is EXTREME ATTENTION TO DETAIL, ACCURACY, AND EXPLICITNESS.

CRITICAL INSTRUCTIONS FOR FORMULAS, SHORTCUTS, CODE & TRICKS:
- Whenever a video, lecture, or transcript mentions or demonstrates software (such as Microsoft Excel, Google Sheets, Python, SQL, Financial Modeling), mathematics, physics, engineering, or step-by-step workflows:
  1. EXPLICIT FORMULAS & SYNTAX: You MUST explicitly document EVERY single formula, function, or equation mentioned or implied (e.g., =XLOOKUP(lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode]), =VLOOKUP(...), =INDEX(..., MATCH(...)), =SUMIFS(...), =TEXTJOIN(...), =IFERROR(...)). Include exact syntax, parameter definitions, and concrete copy-paste examples in code blocks.
  2. KEYBOARD SHORTCUTS & PRO TRICKS: Include a dedicated section "## ⚡ Keyboard Shortcuts, Tips & Pro-Tricks" listing all keyboard shortcuts (e.g., Ctrl + Shift + L to toggle filters, Alt + = for AutoSum, F4 to lock cell references $A$1, Ctrl + E for Flash Fill, Alt + W + V + G for gridlines), menu commands, mouse drag tricks, and pro user habits.
  3. STEP-BY-STEP WORKFLOWS: Provide clear numbered, step-by-step instructions for any multi-step procedure or trick demonstrated in the video.
  4. DETAILED MARKDOWN NOTES: Include comprehensive notes with markdown tables, formatted code blocks (\`\`\`excel or \`\`\`sheets), bold key terms, and definition callouts (>).
  5. FLASHCARDS: Generate flashcards that test specific formulas, syntax rules, parameter order, keyboard shortcuts, and "how-to" step-by-step solutions!

LANGUAGE INSTRUCTIONS:
${getTargetLanguageInstruction(targetLanguage)}
- ALWAYS accurately specify the 'detectedLanguage' field separately from the selected output language.
- Set 'outputLanguage' to exactly "${targetLanguage}".`;

    const prompt = `Analyze this lecture/video resource with maximum attention to detail:
YouTube Video URL: ${youtubeUrl || `https://www.youtube.com/watch?v=${videoId}`}
Video Title: ${videoTitle || "Untitled Lecture"}
${customTranscript ? `Transcript / Content provided by user:\n"""${customTranscript}"""` : ""}

Options:
- Target Output Language: ${targetLanguage}
- Study Focus: ${focusArea} (If focus is formulas, software, or technical, capture every formula, keyboard shortcut, parameter, and tip!)
- Number of Flashcards to generate: ${flashcardCount}

REQUIRED IN YOUR OUTPUT:
- Executive summary highlighting key objectives and practical outcomes
- 5 to 8 Key Takeaways (include specific formulas/shortcuts if applicable)
- Detailed Markdown Notes with dedicated sections for:
  - Overview & Objectives
  - Step-by-Step Concepts & Walkthrough
  - Formulas, Functions & Syntax Reference (with exact formula syntax & copy-paste examples)
  - Keyboard Shortcuts, Tips & Pro-Tricks
  - Common Mistakes & Pro-Tips
- Exactly ${flashcardCount} flashcards testing both concept comprehension and specific formulas/shortcuts/steps!

Respond ONLY with a JSON object matching this schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedLanguage: { type: Type.STRING, description: "Language spoken in the original video/lecture" },
            outputLanguage: { type: Type.STRING, description: "The selected target language used for this generated output" },
            title: { type: Type.STRING, description: "Clean descriptive title for the lecture" },
            category: { type: Type.STRING, description: "Subject category e.g. STEM, History, Computer Science, Languages, Medicine" },
            summary: { type: Type.STRING, description: "Clear executive summary of the lecture" },
            targetAudience: { type: Type.STRING, description: "Who should watch this lecture" },
            difficultyLevel: { type: Type.STRING, description: "Beginner, Intermediate, or Advanced" },
            keyTakeaways: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5 to 8 key takeaways and core takeaways"
            },
            lectureNotesMarkdown: {
              type: Type.STRING,
              description: "Comprehensive lecture notes in clean Markdown with H1 (#), H2 (##), callouts (>), bold key terms, tables or code/math if applicable"
            },
            flashcards: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING, description: "Front of flashcard question" },
                  answer: { type: Type.STRING, description: "Back of flashcard answer" },
                  hint: { type: Type.STRING, description: "Optional helpful hint" },
                  explanation: { type: Type.STRING, description: "Detailed explanation of why the answer is correct" },
                  difficulty: { type: Type.STRING, description: "easy, medium, or hard" }
                },
                required: ["question", "answer"]
              }
            },
            suggestedQuestions: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 to 4 recommended follow-up study questions"
            }
          },
          required: [
            "detectedLanguage",
            "outputLanguage",
            "title",
            "category",
            "summary",
            "keyTakeaways",
            "lectureNotesMarkdown",
            "flashcards"
          ]
        }
      }
    });

    const textOutput = response.text || "{}";
    const data = JSON.parse(textOutput);

    // Format flashcards with unique IDs
    const formattedCards = (data.flashcards || []).map((card: any, idx: number) => ({
      id: `card-${Date.now()}-${idx}`,
      question: card.question || "Question",
      answer: card.answer || "Answer",
      hint: card.hint || "",
      explanation: card.explanation || "",
      difficulty: card.difficulty === "easy" || card.difficulty === "hard" ? card.difficulty : "medium",
      mastered: false
    }));

    res.json({
      ...data,
      outputLanguage: targetLanguage,
      flashcards: formattedCards
    });
  } catch (error: any) {
    console.error("Error generating lecture analysis:", error);
    res.status(500).json({
      error: "Failed to generate lecture analysis",
      details: error?.message || "Unknown error"
    });
  }
});

/**
 * Ask Questions about the Lecture (AI Tutor Chat)
 */
app.post("/api/lecture-qa", async (req, res) => {
  try {
    const {
      lectureTitle,
      lectureNotesMarkdown,
      summary,
      userQuestion,
      chatHistory,
      targetLanguage: requestedTargetLanguage,
    } = req.body;

    if (!userQuestion) {
      return res.status(400).json({ error: "userQuestion is required" });
    }

    const targetLanguage = getTargetLanguage(requestedTargetLanguage);
    const ai = getGenAI();

    const systemInstruction = `You are LectureMind AI Tutor. You help students understand and master the contents of this specific lecture titled "${lectureTitle || "Lecture"}".
Use the lecture notes and summary provided below to answer student questions thoroughly, clearly, and concisely.
If a question goes beyond the lecture, provide a helpful response while pointing out how it connects back to the lecture topic.

${getTargetLanguageInstruction(targetLanguage)}

LECTURE SUMMARY:
${summary || ""}

LECTURE NOTES:
${lectureNotesMarkdown || ""}`;

    const contentsPrompt = `Previous discussion:\n${
      (chatHistory || [])
        .map((m: any) => `${m.sender === "user" ? "Student" : "Tutor"}: ${m.text}`)
        .join("\n")
    }\n\nStudent Question: ${userQuestion}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contentsPrompt,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    res.json({
      answer: response.text || "I apologize, I couldn't generate an answer at this moment."
    });
  } catch (error: any) {
    console.error("Error in lecture Q&A:", error);
    res.status(500).json({ error: "Failed to process question", details: error?.message });
  }
});

/**
 * Generate Additional Harder / Specific Flashcards
 */
app.post("/api/more-flashcards", async (req, res) => {
  try {
    const {
      lectureTitle,
      lectureNotesMarkdown,
      topic,
      targetLanguage: requestedTargetLanguage,
    } = req.body;

    const targetLanguage = getTargetLanguage(requestedTargetLanguage);
    const ai = getGenAI();

    const prompt = `Generate 5 additional high-quality study flashcards for the lecture "${lectureTitle}".
${topic ? `Focus specifically on the subtopic: ${topic}` : "Focus on harder, deeper concept checks and application questions."}

${getTargetLanguageInstruction(targetLanguage)}

Lecture Notes context:
${(lectureNotesMarkdown || "").slice(0, 3000)}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              answer: { type: Type.STRING },
              hint: { type: Type.STRING },
              explanation: { type: Type.STRING },
              difficulty: { type: Type.STRING }
            },
            required: ["question", "answer"]
          }
        }
      }
    });

    const cards = JSON.parse(response.text || "[]");
    const formattedCards = cards.map((c: any, idx: number) => ({
      id: `more-card-${Date.now()}-${idx}`,
      question: c.question,
      answer: c.answer,
      hint: c.hint || "",
      explanation: c.explanation || "",
      difficulty: c.difficulty || "medium",
      mastered: false
    }));

    res.json({ flashcards: formattedCards });
  } catch (error: any) {
    console.error("Error generating extra flashcards:", error);
    res.status(500).json({ error: "Failed to generate extra flashcards" });
  }
});

/**
 * Server Startup & Vite Integration
 */
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`LectureMind server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
