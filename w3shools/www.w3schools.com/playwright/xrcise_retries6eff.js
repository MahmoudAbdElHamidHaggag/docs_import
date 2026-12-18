qobjects = [
  {
    question: "What is a flaky test?",
    options: [
      "A test that sometimes passes and sometimes fails, without any change to the code",
      "A test that always fails",
      "A test that is skipped",
      "A test that runs slowly"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_retries1.htm"
  },
  {
    draganddroptext: "<code>npx playwright test ___=100 -g \"has title\"</code>",
    draganddropquestion: "Complete the command to run the test 100 times, to check that it is not flaky.",
    options: ["--repeat-each", "--retries", "--workers", "--shard"],
    correct: [0]
  },
  {
    question: "Which option makes flaky tests fail the run?",
    options: [
      "--fail-on-flaky-tests",
      "--last-failed",
      "--forbid-only",
      "--repeat-each"
    ],
    correct: 0
  }
];
