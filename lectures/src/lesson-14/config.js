/* ===== lesson 14 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-14-v1',
  brand: ['أول صفحة لمازن', "Mazen's First Page"],
  /* topic = index in L14_TOPICS (null = not chosen yet); speed = the skeleton speed-run times in ms, one per finished round */
  fresh: { topic: null, speed: [], sent: null },
  /* the 16 stations draw a web page: 0-4 the sheet with its folded corner (5), 6-7 the heading, 8-15 four lines of text */
  pts: [[30, 4], [58, 4], [70, 16], [70, 54], [30, 54], [58, 16], [37, 22], [55, 22], [37, 30], [63, 30], [37, 37], [63, 37], [37, 44], [63, 44], [37, 50], [52, 50]],
  skip: [5, 6, 8, 10, 12, 14], extra: [[4, 0], [1, 5], [5, 2]],
};
