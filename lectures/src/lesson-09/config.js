/* ===== lesson 9 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-09-v1',
  brand: ['أدوات مازن الأربع', "Mazen's Four Tools"],
  fresh: { sent: null },
  /* the 15 stations draw a decomposition tree: the big job on top (0), two jobs under it (1-2), four under those (3-6), eight leaves (7-14).
     Every line is listed in extra (parent to child), so no point is joined to the one before it. */
  pts: [[50, 6], [28, 22], [72, 22], [17, 38], [39, 38], [61, 38], [83, 38],
    [11.5, 54], [22.5, 54], [33.5, 54], [44.5, 54], [55.5, 54], [66.5, 54], [77.5, 54], [88.5, 54]],
  skip: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14],
  extra: [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6], [3, 7], [3, 8], [4, 9], [4, 10], [5, 11], [5, 12], [6, 13], [6, 14]],
};
