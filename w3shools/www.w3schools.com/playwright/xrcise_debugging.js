qobjects = [
  {
    question: "In a Playwright error message, what does the call log show?",
    options: [
      "Your whole test file",
      "What Playwright was doing, like waiting for a locator",
      "A list of all tests in the run",
      "The messages from the browser console"
    ],
    correct: 1
  },
  {
    question: "A click waits until the test timeout is exceeded. What does that usually mean?",
    options: [
      "The locator matches nothing",
      "The browser is not installed",
      "The test has too many assertions",
      "The test file has a syntax error"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_debugging1.htm"
  },
  {
    question: "Which file, listed at the end of the error, holds a page snapshot of the failed test?",
    options: [
      "error-context.md",
      "playwright.config.js",
      "results.xml",
      "package.json"
    ],
    correct: 0
  }
];
