qobjects = [
  {
    question: "What happens when a soft assertion fails?",
    options: [
      "The test is marked as failed, but keeps running",
      "The test stops at once",
      "The failure is ignored and the test passes",
      "Playwright runs the whole test again"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_assertions_soft1.htm"
  },
  {
    draganddroptext: "<code>await expect(<br>&nbsp;&nbsp;page.getByTestId('todo-count'),<br>&nbsp;&nbsp;'The counter should include the new todo'<br>).toHaveText('2 items left', { ___: 2000 });</code>",
    draganddropquestion: "Complete the code so this assertion gives up after 2 seconds.",
    options: [
      "timeout",
      "delay",
      "wait",
      "retries"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Where do you put a custom error message for an assertion?",
    options: [
      "As the second argument of <code>expect()</code>",
      "As an option of the matcher",
      "In <code>playwright.config.js</code>",
      "In a <code>console.log()</code> before the assertion"
    ],
    correct: 0
  }
];
