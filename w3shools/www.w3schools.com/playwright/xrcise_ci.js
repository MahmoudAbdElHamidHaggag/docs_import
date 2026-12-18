qobjects = [
  {
    question: "In the generated GitHub Actions workflow, which command installs the browsers and the Linux system libraries they need?",
    options: ["npm ci","npx playwright install --with-deps","npx playwright test","npm install playwright"],
    correct: 1
  },
  {
    fillintheblanks: "exercise_ci1.htm"
  },
  {
    draganddroptext: "<code>npx playwright test ___=1/2</code>",
    draganddropquestion: "Complete the command to run the first of two parts of the tests.",
    options: ["--shard","--workers","--project","--retries"],
    correct: [0]
  },
  {
    question: "Why does the workflow upload the report with if: ${{ !cancelled() }}?",
    options: ["So the report is uploaded even when tests failed","So the report is only uploaded when all tests pass","So the run stops when a test fails","So the report is deleted after 30 days"],
    correct: 0
  }
];
