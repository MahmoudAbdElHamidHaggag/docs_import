qobjects = [
  {
    question: "How do you read a signal's value?",
    options: [
      "Call it like a function (e.g., count())",
      "Access .value",
      "Use count.get()"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>const double = ___(() => count() * 2);</code>",
    draganddropquestion: "Pick the API to create a derived value:",
    options: [
      "signal",
      "computed",
      "effect"
    ],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_signals1.htm"
  }
]
