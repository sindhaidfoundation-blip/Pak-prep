import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'pak-prep-progress-v1';

export type QuizResult = {
  id: string;
  subject: string;
  category?: string;
  score: number;
  total: number;
  answered: number;
  completedAt: string;
};

export type Progress = {
  bookmarks: string[];
  completedQuizIds: string[];
  quizResults: QuizResult[];
  lastOpenedAt?: string;
};

const empty: Progress = { bookmarks: [], completedQuizIds: [], quizResults: [] };

export async function getProgress(): Promise<Progress> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return empty;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return empty;
    const value = parsed as Record<string, unknown>;
    const quizResults = Array.isArray(value.quizResults)
      ? value.quizResults.filter((item): item is QuizResult => {
          if (!item || typeof item !== 'object') return false;
          const result = item as Record<string, unknown>;
          return typeof result.id === 'string'
            && typeof result.subject === 'string'
            && typeof result.score === 'number'
            && typeof result.total === 'number'
            && typeof result.answered === 'number'
            && typeof result.completedAt === 'string';
        })
      : [];
    return {
      bookmarks: Array.isArray(value.bookmarks)
        ? value.bookmarks.filter((item): item is string => typeof item === 'string')
        : [],
      completedQuizIds: Array.isArray(value.completedQuizIds)
        ? value.completedQuizIds.filter((item): item is string => typeof item === 'string')
        : [],
      quizResults,
      ...(typeof value.lastOpenedAt === 'string' ? { lastOpenedAt: value.lastOpenedAt } : {}),
    };
  } catch {
    return empty;
  }
}

export async function saveProgress(progress: Progress): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(progress));
}

export async function toggleBookmark(id: string): Promise<Progress> {
  const progress = await getProgress();
  const bookmarks = progress.bookmarks.includes(id)
    ? progress.bookmarks.filter(item => item !== id)
    : [...progress.bookmarks, id];
  const next = { ...progress, bookmarks };
  await saveProgress(next);
  return next;
}
