qobjects = [
  {
    question: "Which hook runs once per worker, before the first test in the file?",
    options: [
      "<code>test.beforeAll()</code>",
      "<code>test.beforeEach()</code>",
      "<code>test.afterAll()</code>",
      "<code>test.afterEach()</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_hooks1.htm"
  },
  {
    draganddroptext: "<code>beforeAll</code> runs once per ___, not once for the whole run.",
    draganddropquestion: "Complete the sentence about hooks and parallel tests.",
    options: [
      "worker",
      "test",
      "project",
      "step"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Why can <code>beforeAll</code> not use <code>page</code>?",
    options: [
      "Each test gets its own page",
      "beforeAll runs after the tests",
      "<code>page</code> only works in Chromium",
      "beforeAll cannot be async"
    ],
    correct: 0
  }
];
