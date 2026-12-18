qobjects = [
  {
    question: "Before <code>fill()</code>, which of these checks does Playwright NOT do?",
    options: [
      "Visible",
      "Enabled",
      "Editable",
      "Stable"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_auto_waiting1.htm"
  },
  {
    draganddroptext: "A test that sometimes passes and sometimes fails is called a ___ test.",
    draganddropquestion: "Complete the sentence.",
    options: [
      "flaky",
      "soft",
      "skipped",
      "headless"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Why should you not use <code>page.waitForTimeout()</code> to wait for a result?",
    options: [
      "It wastes time when the page is fast, and fails when the page is slow",
      "It does not exist in Playwright",
      "It only works in Chromium",
      "It closes the page when the time is up"
    ],
    correct: 0
  }
];
