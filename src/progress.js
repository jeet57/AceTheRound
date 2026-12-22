const STORAGE_KEY = "acetheround.progress.v1";

export const buildProgressKey = (topicKey, qID) => `${topicKey}:${qID}`;

export const loadProgress = () => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
};

export const saveProgress = (progress) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* storage unavailable (private mode / quota): progress is session-only */
  }
};

export const getTopicProgress = (progress, topicKey) => {
  const entries = Object.entries(progress || {}).filter(
    ([key]) => key.startsWith(`${topicKey}:`)
  );
  const totalCount = entries.length;
  const completedCount = entries.filter(([, v]) => v && v.completed).length;
  const bookmarkedCount = entries.filter(([, v]) => v && v.bookmarked).length;
  return { totalCount, completedCount, bookmarkedCount };
};

// Removes all progress entries for one topic, preserving other topics.
export const resetTopicProgress = (progress, topicKey) => {
  const prefix = `${topicKey}:`;
  const next = {};
  Object.entries(progress || {}).forEach(([key, value]) => {
    if (!key.startsWith(prefix)) next[key] = value;
  });
  return next;
};
