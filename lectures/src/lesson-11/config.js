/* ===== lesson 11 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-11-v1',
  brand: ['مازن المحقّق', 'Mazen the Detective'],
  /* nothing is kept between visits except the sentence chosen in the teach station */
  fresh: { sent: null },
  /* the 16 stations draw a detective's magnifying glass: 0-11 the round lens (closed by the extra line 11-0), 12-15 the handle */
  pts: [[52.7, 35.7], [44.7, 40.4], [35.3, 40.4], [27.3, 35.7], [22.6, 27.7], [22.6, 18.3], [27.3, 10.3], [35.3, 5.6], [44.7, 5.6], [52.7, 10.3], [57.4, 18.3], [57.4, 27.7],
    [59.5, 41.5], [66, 46.5], [72.5, 51.5], [79, 56.5]],
  skip: [12], extra: [[11, 0], [0, 12]],
};
