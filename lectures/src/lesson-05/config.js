/* ===== lesson 5 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-05-v1',
  brand: ['مازن والروبوت', "Mazen's Literal Robot"],
  /* tea = how far the tea algorithm got (null = the opening demo, 0-5 = exact steps written); boss = { p: [done, done, done], t0, t1 } */
  fresh: { tea: null, boss: null, sent: null },
  /* the 16 stations draw a robot head: 0-1 the antenna, 1-8 the outline of the head, 9 and 10 the ears, 11 and 12 the eyes, 13-15 the smile */
  pts: [[50, 5], [50, 15], [72, 15], [72, 34], [72, 54], [50, 54], [28, 54], [28, 34], [28, 15], [17, 34], [83, 34], [41, 26], [59, 26], [40, 39], [50, 43], [60, 39]],
  skip: [9, 10, 11, 12, 13], extra: [[8, 1], [7, 9], [3, 10]],
};
