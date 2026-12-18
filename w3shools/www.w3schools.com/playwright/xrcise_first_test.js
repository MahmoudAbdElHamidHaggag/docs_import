qobjects = [
  {
    question: "How does Playwright find your test files?",
    options: [
      "Every file ending in .spec.js is a test file",
      "Every .js file in the project is a test file",
      "Only a file named test.js is a test file",
      "You list every test file in package.json"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_first_test1.htm"
  },
  {
    draganddroptext: "<code>await page.getByPlaceholder('What needs to be done?').___('Learn Playwright');<br>await page.getByRole('button', { name: 'Add' }).___();</code>",
    draganddropquestion: "Complete the code to type a todo and click the Add button.",
    options: [
      "fill",
      "click",
      "goto",
      "expect"
    ],
    correct: [
      0,
      1
    ]
  },
  {
    question: "What happens if you forget <code>await</code> in front of an action?",
    options: [
      "The test moves on before the action is done",
      "Playwright adds the await for you",
      "The test runs with a visible browser window",
      "The action runs twice"
    ],
    correct: 0
  }
];
