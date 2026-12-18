qobjects = [
  {
    question: "Which function puts related tests together in a group?",
    options: [
      "<code>test.describe()</code>",
      "<code>test.group()</code>",
      "<code>test.step()</code>",
      "<code>test.only()</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_groups_tags1.htm"
  },
  {
    draganddroptext: "<code>test('log in', { ___: '@smoke' }, async ({ page }) =&gt; {</code>",
    draganddropquestion: "Complete the code to give the test the @smoke tag.",
    options: [
      "tag",
      "annotation",
      "grep",
      "name"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Which command runs every test except the ones tagged @smoke?",
    options: [
      "<code>npx playwright test --grep-invert @smoke</code>",
      "<code>npx playwright test --grep @smoke</code>",
      "<code>npx playwright test --skip @smoke</code>",
      "<code>npx playwright test --list @smoke</code>"
    ],
    correct: 0
  }
];
