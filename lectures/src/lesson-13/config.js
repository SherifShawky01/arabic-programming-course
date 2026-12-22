/* ===== lesson 13 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-13-v1',
  brand: ['امتحان تجريبي: التفكير الحسابي', 'Mock Exam: Computational Thinking'],
  /* paper = the marks of the six exam tasks, kept from the first time each one is finished; t0 = when the paper started */
  fresh: { paper: { t1: null, t2: null, t3: null, t4: null, t5: null, t6: null }, t0: null, sent: null },
  /* the 14 stations draw an exam paper with a big tick beside it: 0-4 the sheet (its top corner cut), 5-10 three lines of writing, 11-13 the tick */
  pts: [[28, 6], [52, 6], [64, 18], [64, 58], [28, 58], [34, 22], [56, 22], [34, 32], [52, 32], [34, 42], [46, 42], [70, 40], [77, 50], [91, 24]],
  skip: [5, 7, 9, 11], extra: [[4, 0]],
};
