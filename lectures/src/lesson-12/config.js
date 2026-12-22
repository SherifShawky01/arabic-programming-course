/* ===== lesson 12 settings (read by core.js) ===== */
const LESSON = {
  key: 'mazen-lesson-12-v1',
  brand: ['امتحان تجريبي: أساسيات التقنية', 'Mock Exam: IT Fundamentals'],
  /* exam = the mock paper (station 12): null before he starts; see scenes-c.js for its fields. sent = the teach station's sentence */
  fresh: { exam: null, sent: null },
  /* the 15 stations draw a ticked exam box ☑: 0-11 the square (closed by the extra line 11-0), 12-14 the tick, which breaks out of the box */
  pts: [[24, 14], [37.3, 14], [50.7, 14], [64, 14], [64, 27.3], [64, 40.7], [64, 54], [50.7, 54], [37.3, 54], [24, 54], [24, 40.7], [24, 27.3],
    [32, 33], [42, 44], [78, 6]],
  skip: [12], extra: [[11, 0]],
};
