qobjects = [
  {
    question: "Why do you write <code>await</code> in front of <code>expect(locator).toBeVisible()</code>?",
    options: [
      "It is async: it retries until the check passes or the timeout runs out",
      "Every JavaScript function needs await",
      "It opens a visible browser window",
      "It turns it into a soft assertion"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_assertions1.htm"
  },
  {
    draganddroptext: "<code>await expect(page.getByRole('tooltip')).___.toBeVisible();</code>",
    draganddropquestion: "Complete the code to check that the tooltip is not visible.",
    options: [
      "not",
      "never",
      "no",
      "soft"
    ],
    correct: [
      0
    ]
  },
  {
    question: "How long does a web-first assertion retry by default?",
    options: [
      "1 second",
      "5 seconds",
      "30 seconds",
      "Until the test ends"
    ],
    correct: 1
  }
];
