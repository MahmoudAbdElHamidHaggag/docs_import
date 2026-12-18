qobjects = [
  {
    question: "What does <code>test.fail()</code> do?",
    options: [
      "The test runs and is expected to fail. If it passes, Playwright reports an error",
      "The test does not run, and is reported as skipped",
      "The whole run stops",
      "The test runs again until it passes"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_skip_only1.htm"
  },
  {
    draganddroptext: "<code>test.___('starts empty', async ({ page }) =&gt; {<br>&nbsp;&nbsp;// only this test runs<br>});</code>",
    draganddropquestion: "Complete the code so that only this test runs.",
    options: [
      "only",
      "skip",
      "fixme",
      "fail"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Which config setting fails the run if someone left <code>test.only()</code> in the code?",
    options: [
      "<code>forbidOnly</code>",
      "<code>retries</code>",
      "<code>fullyParallel</code>",
      "<code>workers</code>"
    ],
    correct: 0
  }
];
