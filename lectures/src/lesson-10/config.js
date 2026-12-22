/* ===== lesson 10 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-10-v1',
  brand: ['مخططات مازن', "Mazen's Flowcharts"],
  fresh: { sent: null },
  /* the 15 stations draw a small flowchart: 0-1 the start, 2-5 a diamond, 6-7 the way down to the end,
     8-10 the arrow that goes back up (the loop), 11-14 the other way out of the diamond, down to the end */
  pts: [[50, 4], [50, 13], [50, 21], [64, 31], [50, 41], [36, 31], [50, 50], [50, 60], [30, 50], [20, 31], [30, 13], [76, 31], [86, 41], [86, 52], [70, 60]],
  skip: [6, 8, 11], extra: [[5, 2], [4, 6], [6, 8], [10, 1], [3, 11], [14, 7]],
};
