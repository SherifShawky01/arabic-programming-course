/* ===== lesson 19 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-19-v1',
  brand: ['ألوان مازن', "Mazen's Paint"],
  /* pal = his three colours from the picture, as '#rrggbb' (null = not picked yet); night = the night.css he wrote (null = not yet) */
  fresh: { pal: null, night: null, sent: null },
  /* the 17 stations draw a painter's palette: 0-11 its outline (4-6 the notch for the thumb), 12-16 five drops of paint on it */
  pts: [[30, 7], [50, 4], [69, 8], [81, 19], [84, 32], [73, 37], [77, 48], [65, 58], [45, 60], [27, 54], [16, 41], [17, 21],
    [33, 24], [48, 17], [63, 22], [31, 40], [47, 47]],
  skip: [12, 13, 14, 15, 16], extra: [[11, 0]],
};
