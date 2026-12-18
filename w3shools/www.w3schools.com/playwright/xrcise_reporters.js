qobjects = [
  {
    question: "Which reporter is the default when you run tests on your own computer?",
    options: [
      "list",
      "dot",
      "html",
      "json"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_reporters1.htm"
  },
  {
    draganddroptext: "<code>reporter: [['html', { open: '___' }]],</code>",
    draganddropquestion: "Make sure the HTML report never opens by itself.",
    options: ["never", "always", "on-failure", "off"],
    correct: [0]
  },
  {
    question: "Which command opens the last HTML report?",
    options: [
      "npx playwright show-report",
      "npx playwright show-trace",
      "npx playwright open",
      "npx playwright test --reporter=html"
    ],
    correct: 0
  }
];
