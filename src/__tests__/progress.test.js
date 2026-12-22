import {
  buildProgressKey,
  loadProgress,
  saveProgress,
  getTopicProgress,
  resetTopicProgress,
} from "../progress";

beforeEach(() => localStorage.clear());

test("buildProgressKey namespaced by topic", () => {
  expect(buildProgressKey("react", 5)).toBe("react:5");
});

test("loadProgress returns empty object with nothing stored", () => {
  expect(loadProgress()).toEqual({});
});

test("loadProgress tolerates corrupted JSON", () => {
  localStorage.setItem("acetheround.progress.v1", "{not json");
  expect(loadProgress()).toEqual({});
});

test("save and load round-trip", () => {
  saveProgress({ "react:1": { completed: true } });
  expect(loadProgress()).toEqual({ "react:1": { completed: true } });
});

test("getTopicProgress counts only the requested topic", () => {
  const progress = {
    "react:1": { completed: true, bookmarked: true },
    "react:2": { completed: false, bookmarked: true },
    "css:1": { completed: true, bookmarked: false },
  };
  const stats = getTopicProgress(progress, "react");
  expect(stats).toEqual({ totalCount: 2, completedCount: 1, bookmarkedCount: 2 });
});

test("getTopicProgress on an unknown topic returns zeros", () => {
  expect(getTopicProgress({}, "redux")).toEqual({
    totalCount: 0,
    completedCount: 0,
    bookmarkedCount: 0,
  });
});

test("resetTopicProgress keeps other topics and drops the target", () => {
  const progress = {
    "react:1": { completed: true },
    "react:2": { bookmarked: true },
    "css:1": { completed: true },
  };
  const next = resetTopicProgress(progress, "react");
  expect(next).toEqual({ "css:1": { completed: true } });
});
