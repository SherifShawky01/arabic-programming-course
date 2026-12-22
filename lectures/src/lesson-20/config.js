/* ===== lesson 20 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-20-v1',
  brand: ['صناديق مازن', "Mazen's Boxes"],
  /* box = the CSS he wrote at "Measure the real width" (the next station starts from it); alone = his time at the business card, in ms */
  fresh: { box: null, alone: null, sent: null },
  /* the 16 stations draw a gift box: 0-3 its body, 4-7 the lid, 8-9 the ribbon down the middle, 10-13 the two loops of the bow, 14-15 the ribbon across */
  pts: [[31, 58], [69, 58], [69, 28], [31, 28], [27, 28], [73, 28], [73, 20], [27, 20], [50, 20], [50, 58], [42, 9], [36, 15], [58, 9], [64, 15], [31, 43], [69, 43]],
  skip: [4, 8, 10, 12, 14], extra: [[3, 0], [7, 4], [8, 10], [11, 8], [8, 12], [13, 8]],
};
