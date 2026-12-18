qobjects = [
  {
    question: "Which command starts recording a new test in a browser?",
    options: [
      "npx playwright record",
      "npx playwright codegen",
      "npx playwright test --record",
      "npx playwright show-trace"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_codegen1.htm"
  },
  {
    question: "Which locator does codegen prefer first, when the element has one?",
    options: [
      "A CSS selector",
      "A test id, like getByTestId()",
      "The text of the element",
      "An XPath"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>npx playwright codegen ___=\"iPhone 15\" https://www.w3schools.com/playwright/practice/todo.html</code>",
    draganddropquestion: "Complete the command to record on a phone screen.",
    options: ["--device", "--viewport-size", "--target", "-b"],
    correct: [0]
  }
];
