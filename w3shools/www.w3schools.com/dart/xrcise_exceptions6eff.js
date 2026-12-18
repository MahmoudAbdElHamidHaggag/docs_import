qobjects = [
  {
    question: "Which block always runs, whether an exception happens or not?",
    options: [
      "<code>catch</code>",
      "<code>on</code>",
      "<code>try</code>",
      "<code>finally</code>"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_exceptions1.htm"
  },
  {
    draganddroptext: "<code>catch (e) { print('Log: $e'); ___; }</code>",
    draganddropquestion: "Complete the code so the same exception is thrown again to the code that called the function.",
    options: [
      "rethrow",
      "return",
      "break",
      "continue"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Which kind of problem should your program normally fix in the code, instead of catching it?",
    options: [
      "A <code>FormatException</code> from bad user input",
      "An <code>Error</code>, like a <code>RangeError</code>",
      "Any exception in a <code>try</code> block",
      "An exception you threw yourself"
    ],
    correct: 1
  }
];
