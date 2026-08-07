import { Lecture, Flashcard } from '../types';
import { SAMPLE_LECTURES } from '../data/samples';

const STORAGE_KEY = 'lecturemind_saved_lectures';

/**
 * Loads saved lectures from LocalStorage.
 * Initializes with sample lectures if none exist.
 */
export function getSavedLectures(): Lecture[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // First load: seed with multi-lingual samples
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_LECTURES));
      return SAMPLE_LECTURES;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return SAMPLE_LECTURES;
  } catch (err) {
    console.error('Error reading saved lectures:', err);
    return SAMPLE_LECTURES;
  }
}

/**
 * Saves a new lecture or updates an existing one
 */
export function saveLecture(lecture: Lecture): void {
  try {
    const lectures = getSavedLectures();
    const index = lectures.findIndex((l) => l.id === lecture.id);
    if (index >= 0) {
      lectures[index] = lecture;
    } else {
      lectures.unshift(lecture);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lectures));
  } catch (err) {
    console.error('Error saving lecture:', err);
  }
}

/**
 * Updates flashcard mastery status in a specific lecture
 */
export function updateFlashcardMastery(lectureId: string, cardId: string, mastered: boolean, difficulty?: 'easy' | 'medium' | 'hard'): Lecture | null {
  try {
    const lectures = getSavedLectures();
    const lecture = lectures.find((l) => l.id === lectureId);
    if (!lecture) return null;

    lecture.flashcards = lecture.flashcards.map((card) => {
      if (card.id === cardId) {
        return {
          ...card,
          mastered,
          difficulty: difficulty || card.difficulty,
          lastReviewed: Date.now()
        };
      }
      return card;
    });

    saveLecture(lecture);
    return lecture;
  } catch (err) {
    console.error('Error updating flashcard mastery:', err);
    return null;
  }
}

/**
 * Deletes a lecture from LocalStorage
 */
export function deleteLecture(lectureId: string): Lecture[] {
  try {
    const lectures = getSavedLectures().filter((l) => l.id !== lectureId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lectures));
    return lectures;
  } catch (err) {
    console.error('Error deleting lecture:', err);
    return [];
  }
}

/**
 * Resets a lecture's flashcard progress
 */
export function resetFlashcardProgress(lectureId: string): Lecture | null {
  try {
    const lectures = getSavedLectures();
    const lecture = lectures.find((l) => l.id === lectureId);
    if (!lecture) return null;

    lecture.flashcards = lecture.flashcards.map((card) => ({
      ...card,
      mastered: false,
      lastReviewed: undefined
    }));

    saveLecture(lecture);
    return lecture;
  } catch (err) {
    console.error('Error resetting flashcards:', err);
    return null;
  }
}
