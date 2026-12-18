qobjects = [
  {
    question: "What is the saved screenshot called, that a visual test compares with?",
    options: ["The baseline","The trace","The diff","The report"],
    correct: 0
  },
  {
    fillintheblanks: "exercise_visual_comparisons1.htm"
  },
  {
    question: "What happens the first time you run a screenshot test?",
    options: ["The test passes, and nothing is saved","Playwright saves the screenshot as the baseline, and the test fails","The test is skipped","Playwright downloads a baseline from the server"],
    correct: 1
  },
  {
    draganddroptext: "<code>npx playwright test ___</code>",
    draganddropquestion: "Complete the command to write new baselines for the screenshots that no longer match.",
    options: ["--update-snapshots","--headed","--ui","--debug"],
    correct: [0]
  }
];
