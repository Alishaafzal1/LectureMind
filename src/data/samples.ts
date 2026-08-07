import { Lecture } from '../types';

export const SAMPLE_LECTURES: Lecture[] = [
  {
    id: 'sample-mit-physics',
    title: "MIT 8.01 Physics - Newton's Laws of Motion & Gravitation",
    youtubeUrl: 'https://www.youtube.com/watch?v=kKKM8Y-u7ds',
    youtubeId: 'kKKM8Y-u7ds',
    channelTitle: 'MIT OpenCourseWare',
    thumbnailUrl: 'https://img.youtube.com/vi/kKKM8Y-u7ds/hqdefault.jpg',
    detectedLanguage: 'English',
    outputLanguage: 'English',
    category: 'Physics & STEM',
    createdAt: Date.now() - 86400000 * 3,
    summary: 'An iconic foundational lecture covering Isaac Newton’s Three Laws of Motion, vector decomposition of forces, inertial frames of reference, and universal gravitation. Explains how force equals mass times acceleration and demonstrates practical applications with friction and incline planes.',
    targetAudience: 'University Undergraduates, AP Physics Students',
    difficultyLevel: 'Intermediate',
    keyTakeaways: [
      'Newton’s First Law: An object remains at rest or in uniform motion unless acted upon by a net external force.',
      'Newton’s Second Law: F = ma (Force is the vector product of mass and acceleration).',
      'Newton’s Third Law: For every action, there is an equal and opposite reaction force.',
      'Frictional forces always oppose relative motion and depend on the normal force coefficient (F_f = μ N).',
      'Gravitational attraction between two point masses follows the inverse-square law: F_g = G(m1 m2) / r^2.'
    ],
    lectureNotesMarkdown: `# MIT 8.01 Classical Mechanics: Newton's Laws

## 1. Fundamental Postulates of Mechanics

Classical mechanics describes the motion of macroscopic objects subject to forces. Space is Euclidean, and time is assumed to be absolute.

### Newton's First Law (Law of Inertia)
> "Every body continues in its state of rest, or of uniform motion in a right line, unless it is compelled to change that state by forces impressed upon it."

- **Inertial Reference Frame**: A frame of reference in which an object with zero net force moves at constant velocity.
- Non-inertial frames (e.g. accelerating cars, rotating carousels) require fictitious forces like centrifugal force.

---

## 2. Quantitative Force & Dynamics

### Newton's Second Law
The vector relationship between net external force $\\vec{F}_{net}$ and acceleration $\\vec{a}$:

$$\\vec{F}_{net} = m \\vec{a} = \\frac{d\\vec{p}}{dt}$$

- **Mass ($m$)**: Scalar intrinsic quantity measuring an object's resistance to acceleration.
- **Acceleration ($\\\\vec{a}$)**: Second time derivative of position vector $\\frac{d^2\\vec{r}}{dt^2}$.

### Free-Body Diagrams (FBD) Step-by-Step
1. Isolate the body of interest.
2. Identify all contact forces (Normal force $N$, Friction $f_s$ or $f_k$, Tension $T$).
3. Identify long-range field forces (Gravity $W = mg$).
4. Define a coordinate system aligned with expected acceleration.
5. Apply $\\sum F_x = m a_x$ and $\\sum F_y = m a_y$.

---

## 3. Action-Reaction Dynamics

### Newton's Third Law
When body A exerts a force on body B ($\\vec{F}_{A \\to B}$), body B simultaneously exerts an equal and opposite force on body A:

$$\\vec{F}_{B \\to A} = -\\vec{F}_{A \\to B}$$

> **Critical Note:** Action-reaction pairs act on **different bodies**. They never cancel out on a single object's free-body diagram!

---

## 4. Universal Gravitation & Inverse Square Law

Gravitational force attraction between two masses $m_1$ and $m_2$ separated by distance $r$:

$$F_g = G \\frac{m_1 m_2}{r^2}$$

Where $G \\approx 6.674 \\times 10^{-11} \\text{ N}\\cdot\\text{m}^2/\\text{kg}^2$. Near Earth's surface, $g = \\frac{G M_E}{R_E^2} \\approx 9.81 \\text{ m/s}^2$.
`,
    flashcards: [
      {
        id: 'mit-fc-1',
        question: "What is an Inertial Frame of Reference?",
        answer: "A reference frame in which an object with zero net force moves at a constant velocity without accelerating.",
        hint: "Think about moving in a straight line without speeding up or slowing down.",
        explanation: "In non-inertial (accelerating) frames, Newton's laws require fictitious forces like centrifugal or Coriolis forces to hold true.",
        difficulty: 'medium',
        mastered: false
      },
      {
        id: 'mit-fc-2',
        question: "State Newton's Second Law in vector equation form.",
        answer: "F_net = m * a (Net Force = Mass × Acceleration)",
        hint: "Relates force, mass, and acceleration.",
        explanation: "Force and acceleration are both vectors pointing in the exact same direction. Mass is the scalar quantity representing inertial resistance.",
        difficulty: 'easy',
        mastered: true
      },
      {
        id: 'mit-fc-3',
        question: "Why do Action and Reaction force pairs never cancel each other out on an object?",
        answer: "Because action and reaction forces act on two DIFFERENT objects, not the same object.",
        hint: "Think about who experiences force A vs force B.",
        explanation: "When you push a wall, the force you exert is on the wall, while the reaction force is exerted back on your hand.",
        difficulty: 'hard',
        mastered: false
      },
      {
        id: 'mit-fc-4',
        question: "How does gravitational attraction change if the distance between two masses is doubled?",
        answer: "The gravitational force is reduced to 1/4th (25%) of its original strength.",
        hint: "Apply the inverse-square law (1 / r²).",
        explanation: "Because F_g is inversely proportional to r², doubling r means 1 / (2²) = 1/4.",
        difficulty: 'medium',
        mastered: true
      }
    ],
    suggestedQuestions: [
      "Can you explain how to set up a free-body diagram for a block sliding down an inclined plane with friction?",
      "What is the difference between static friction coefficient and kinetic friction coefficient?",
      "How does Newton's Second Law apply when mass changes over time, like in a rocket burning fuel?"
    ]
  },
  {
    id: 'sample-es-cuantica',
    title: 'Física Cuántica y el Principio de Incertidumbre de Heisenberg',
    youtubeUrl: 'https://www.youtube.com/watch?v=p7bzE1E5pmY',
    youtubeId: 'p7bzE1E5pmY',
    channelTitle: 'Quantum Discovery (En Español)',
    thumbnailUrl: 'https://img.youtube.com/vi/p7bzE1E5pmY/hqdefault.jpg',
    detectedLanguage: 'Spanish',
    outputLanguage: 'Spanish',
    category: 'Physics & Astronomy',
    createdAt: Date.now() - 86400000 * 2,
    summary: 'Una clase magistral explicativa en español sobre los fundamentos de la mecánica cuántica, la dualidad onda-partícula, la ecuación de Schrödinger y el principio de incertidumbre enunciado por Werner Heisenberg en 1927.',
    targetAudience: 'Estudiantes Universitarios de Ciencias y Entusiastas de la Física',
    difficultyLevel: 'Intermediate',
    keyTakeaways: [
      'Dualidad Onda-Partícula: Las partículas subatómicas como los electrones exhiben propiedades tanto corpusculares como ondulatorias.',
      'Principio de Incertidumbre: Es imposible medir simultáneamente con precisión absoluta la posición (x) y el momento (p) de una partícula subatómica (Δx · Δp ≥ ℏ/2).',
      'Función de Onda (Ψ): Describe la amplitud de probabilidad cuántica de un sistema dinámico.',
      'Efecto Túnel Cuántico: La probabilidad no nula de que una partícula atraviese una barrera de potencial superior a su energía cinética.'
    ],
    lectureNotesMarkdown: `# Introducción a la Mecánica Cuántica

## 1. El Colapso de la Física Clásica

A finales del siglo XIX, fenómenos como la **radiación del cuerpo negro** y el **efecto fotoeléctrico** no podían explicarse mediante las leyes electromagnéticas clásicas de Maxwell.

### Hitos Clave:
1. **Max Planck (1900)**: Introdujo la cuantización de la energía ($E = h \\nu$), donde $h = 6.626 \\times 10^{-34} \\text{ J}\\cdot\\text{s}$.
2. **Albert Einstein (1905)**: Explicó el efecto fotoeléctrico demostrando que la luz está cuantizada en fotones.
3. **Louis de Broglie (1924)**: Postuló que toda materia posee una longitud de onda asociada: $\\lambda = \\frac{h}{p}$.

---

## 2. Principio de Incertidumbre de Heisenberg (1927)

Heisenberg demostró formalmente que existe un límite fundamental en la precisión de mediciones simultáneas de pares conjugados de variables observables:

$$\\Delta x \\cdot \\Delta p \\ge \\frac{\\hbar}{2}$$

Donde $\\hbar = \\frac{h}{2\\pi}$ es la constante reducida de Planck.

### Interpretación Física:
- Cuanto más precisamente se conoce la **posición** ($\\Delta x \\to 0$), más incierto se vuelve el **momento lineal** ($\\Delta p \\to \\infty$).
- No se trata de un defecto de los instrumentos de medición, sino de una propiedad intrínseca de la naturaleza cuántica.
`,
    flashcards: [
      {
        id: 'es-fc-1',
        question: "¿Qué postula el Principio de Incertidumbre de Heisenberg?",
        answer: "Es imposible conocer simultáneamente y con precisión absoluta la posición y el momento lineal de una partícula cuántica (Δx · Δp ≥ ℏ/2).",
        hint: "Piensa en medir la posición de un electrón con un fotón de alta energía.",
        explanation: "Al intentar medir la posición exacta de un electrón usando luz de longitud de onda muy corta, la energía del fotón altera impredeciblemente su velocidad (momento).",
        difficulty: 'medium',
        mastered: true
      },
      {
        id: 'es-fc-2',
        question: "¿Cuál es la fórmula de De Broglie para la longitud de onda de una partícula?",
        answer: "λ = h / p (Longitud de onda = Constante de Planck dividido entre el Momento Lineal)",
        hint: "Relaciona propiedades ondulatorias (λ) con propiedades corpusculares (p).",
        explanation: "Demuestra que la materia en movimiento tiene una onda asociada proporcional a la constante de Planck.",
        difficulty: 'easy',
        mastered: false
      }
    ],
    suggestedQuestions: [
      "¿Cómo se relaciona la ecuación de Schrödinger con la función de onda Ψ?",
      "¿En qué consiste el experimento de la doble rendija y por qué demuestra la dualidad cuántica?",
      "¿Qué aplicaciones tecnológicas modernas dependen del efecto túnel cuántico?"
    ]
  },
  {
    id: 'sample-fr-ai',
    title: "Introduction à l'Intelligence Artificielle et aux Réseaux de Neurones",
    youtubeUrl: 'https://www.youtube.com/watch?v=aircAruvnKk',
    youtubeId: 'aircAruvnKk',
    channelTitle: 'Université Sorbonne / France',
    thumbnailUrl: 'https://img.youtube.com/vi/aircAruvnKk/hqdefault.jpg',
    detectedLanguage: 'French',
    outputLanguage: 'French',
    category: 'Computer Science & AI',
    createdAt: Date.now() - 86400000 * 1,
    summary: "Un cours fondamental dispensé en français présentant les concepts essentiels du Deep Learning, l'architecture des réseaux de neurones artificiels, la rétropropagation du gradient et les fonctions d'activation modernes.",
    targetAudience: 'Étudiants en Informatique et Data Science',
    difficultyLevel: 'Intermediate',
    keyTakeaways: [
      'Perceptron Artificiel: Modèle mathématique inspiré du neurone biologique combinant une somme pondérée et une fonction d’activation.',
      'Fonctions d’Activation: Indispensables pour introduire de la non-linéarité (ex: ReLU, Sigmoïde, Softmax).',
      'Rétropropagation du Gradient: Algorithme clé utilisant la règle de dérivation en chaîne (Chain Rule) pour ajuster les poids synaptiques.',
      'Surapprentissage (Overfitting): Lorsque le modèle mémorise le jeu d’entraînement au détriment de la généralisation sur de nouvelles données.'
    ],
    lectureNotesMarkdown: `# Introduction au Deep Learning et Réseaux de Neurones

## 1. Structure du Perceptron Simple

Un neurone artificiel calcule une combinaison linéaire de ses entrées $x_i$ pondérées par des poids $w_i$, puis applique une fonction d'activation $f$:

$$y = f\\left( \\sum_{i=1}^{n} w_i x_i + b \\right) = f(\\mathbf{w}^T \\mathbf{x} + b)$$

- **Poids ($w_i$)**: Représentent l'importance de chaque variable d'entrée.
- **Biais ($b$)**: Permet de décaler la courbe de la fonction d'activation.

---

## 2. Fonctions d'Activation courantes

1. **ReLU (Rectified Linear Unit)**: $f(x) = \\max(0, x)$
   - Évite la disparition du gradient (*vanishing gradient problem*).
2. **Sigmoïde**: $f(x) = \\frac{1}{1 + e^{-x}}$
   - Utile pour les probabilités binaires (sortie entre 0 et 1).
3. **Softmax**: Utilisée pour la classification multi-classes.

---

## 3. Entraînement par Descente de Gradient

L'objectif est de minimiser une fonction de perte $L(\\mathbf{w})$. La mise à jour des poids s'effectue selon la formule:

$$\\mathbf{w}^{(t+1)} = \\mathbf{w}^{(t)} - \\eta \\nabla L(\\mathbf{w})$$

Où $\\eta$ est le **taux d'apprentissage** (*learning rate*).
`,
    flashcards: [
      {
        id: 'fr-fc-1',
        question: "Pourquoi les fonctions d'activation non-linéaires sont-elles essentielles dans un réseau de neurones?",
        answer: "Sans non-linéarité, la superposition de plusieurs couches de neurones équivaudrait simplement à une seule transformation linéaire.",
        hint: "Pensez à la combinaison de deux matrices linéaires.",
        explanation: "Elles permettent au réseau d'apprendre des frontières de décision complexes et non linéaires.",
        difficulty: 'medium',
        mastered: true
      },
      {
        id: 'fr-fc-2',
        question: "Qu'est-ce que la rétropropagation du gradient (Backpropagation)?",
        answer: "Un algorithme qui calcule le gradient de la fonction de perte par rapport à chaque poids du réseau en utilisant la règle de dérivation en chaîne.",
        hint: "Comment les erreurs se propagent de la sortie vers l'entrée.",
        explanation: "Elle permet d'ajuster efficacement les poids synaptiques pour réduire l'erreur globale du modèle.",
        difficulty: 'hard',
        mastered: false
      }
    ],
    suggestedQuestions: [
      "Comment la régularisation L2 (Ridge) et le Dropout préviennent-ils le surapprentissage?",
      "Quelle est la différence fondamentale entre un réseau convolutif (CNN) et un réseau récurrent (RNN)?"
    ]
  },
  {
    id: 'sample-jp-bio',
    title: '細胞生物学：ミトコンドリアとATP合成の仕組み',
    youtubeUrl: 'https://www.youtube.com/watch?v=00jbG_cfGuQ',
    youtubeId: '00jbG_cfGuQ',
    channelTitle: 'Biology Academic JP',
    thumbnailUrl: 'https://img.youtube.com/vi/00jbG_cfGuQ/hqdefault.jpg',
    detectedLanguage: 'Japanese',
    outputLanguage: 'Japanese',
    category: 'Biology & Life Sciences',
    createdAt: Date.now() - 86400000 * 4,
    summary: '真核細胞における「細胞の発電所」と呼ばれるミトコンドリアの二重膜構造、クエン酸回路（TCA回路）、電子伝達系、およびATP合成酵素によるエネルギー生成メカニズムを解説する講義。',
    targetAudience: '医学生・生物学専攻の大学生・高校生物受講生',
    difficultyLevel: 'Intermediate',
    keyTakeaways: [
      'ミトコンドリアの二重膜構造: 外膜と内膜（クリステ）によって分断された内膜腔とマトリックスから構成される。',
      'ATP (アデノシン三リン酸): 細胞内の「エネルギー通貨」として化学エネルギーを貯蔵・供給する。',
      'クエン酸回路: マトリックス内で行われ、ピルビン酸からNADHやFADH2などの高エネルギー電子担体を生成する。',
      '化学浸透説 (Mitchell説): 水素イオン（H+）の濃度勾配を利用してATP合成酵素がATPを産生する。'
    ],
    lectureNotesMarkdown: `# 細胞生物学：ミトコンドリアとエネルギー代謝

## 1. ミトコンドリアの構造と特徴

ミトコンドリアは真核細胞の細胞質に存在する呼吸器官であり、独自のDNA（mtDNA）とリボソームを保有しています（細胞内共生説）。

- **外膜 (Outer Membrane)**: チャネルタンパク質（ポリン）が存在し、小分子を透過させる。
- **内膜 (Inner Membrane)**: クリステ構造を形成し、表面積を拡大。電子伝達系タンパク質群が配置されている。
- **マトリックス (Matrix)**: クエン酸回路の酵素群やmtDNAが存在する。

---

## 2. ATP合成の3段階

1. **解糖系 (Glycolysis)** [細胞質]: グルコース 1分子 $\\to$ ピルビン酸 2分子 + 2 ATP + 2 NADH
2. **クエン酸回路 (TCA Cycle)** [マトリックス]: アセチルCoAを分解し、大量の NADH / FADH2 を生成。
3. **電子伝達系・酸化的大リン酸化** [内膜]: NADHとFADH2からの電子移動に伴い、H+がマトリックスから膜間腔へ汲み出される。

---

## 3. ATP合成酵素のモーター回転機構

膜間腔に蓄積された H+ が濃度勾配に従ってマトリックスへ逆流する際、**ATP合成酵素 ($F_oF_1$-ATPase)** の軸が機械的に回転し、ADP と リン酸から大量の ATP（約30〜32分子）が合成されます。
`,
    flashcards: [
      {
        id: 'jp-fc-1',
        question: "ミトコンドリアの内膜が折れ込んで形成される構造の名称は？",
        answer: "クリステ (Cristae)",
        hint: "表面積を大きくして電子伝達系を効率よく配置するための折り畳み構造です。",
        explanation: "クリステの存在により、多くの電子伝達系複合体とATP合成酵素を内膜上に配置できます。",
        difficulty: 'easy',
        mastered: true
      },
      {
        id: 'jp-fc-2',
        question: "化学浸透説において、ATP合成酵素を駆動する直接のエネルギー源は何ですか？",
        answer: "膜間腔とマトリックス間の水素イオン（H+）の濃度勾配（電気化学的勾配）",
        hint: "ダムの水圧のように、イオンの偏りが回転エネルギーに変換されます。",
        explanation: "電子伝達系によって汲み出されたH+がATP合成酵素を通ってマトリックスへ戻る力を利用します。",
        difficulty: 'medium',
        mastered: false
      }
    ],
    suggestedQuestions: [
      "なぜクエン酸回路には酸素（O2）が直接必要ではないにもかかわらず、好気条件でのみ進行するのですか？",
      "脱共役タンパク質（UCP1）が褐色脂肪細胞で熱を発生させる仕組みを説明してください。"
    ]
  }
];
