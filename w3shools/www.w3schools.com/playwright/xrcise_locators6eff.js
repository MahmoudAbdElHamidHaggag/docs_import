qobjects = [
  {
    question: "Which locator is the best choice for most elements?",
    options: [
      "<code>getByRole()</code>",
      "<code>getByTestId()</code>",
      "<code>page.locator()</code> with a CSS selector",
      "<code>page.locator()</code> with XPath"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_locators1.htm"
  },
  {
    draganddroptext: "<code>page.getByText('Welcome, student!', { ___: true })</code>",
    draganddropquestion: "Complete the code so the whole text must match, with the same case.",
    options: [
      "exact",
      "strict",
      "match",
      "full"
    ],
    correct: [
      0
    ]
  },
  {
    question: "When does a locator look for the element on the page?",
    options: [
      "When you create the locator",
      "Every time you use the locator",
      "Once, when the page loads",
      "Only when the test fails"
    ],
    correct: 1
  }
];
