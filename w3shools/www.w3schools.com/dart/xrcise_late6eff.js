qobjects = [
  {
    question: "What does the <code>late</code> keyword tell Dart?",
    options: [
      "The variable can hold <code>null</code>",
      "The variable will get a value later, before it is used",
      "The variable can never change",
      "The program should run the line at the end"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_late1.htm"
  },
  {
    draganddroptext: "<code>late ___ int highScore;</code>",
    draganddropquestion: "Complete the code so the variable can get a value later, but only one time.",
    options: [
      "final",
      "const",
      "var",
      "once"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What happens if you read a <code>late</code> variable before it has a value?",
    options: [
      "It returns <code>null</code>",
      "It returns an empty string",
      "The program stops with a <code>LateInitializationError</code>",
      "Dart gives it the value <code>0</code>"
    ],
    correct: 2
  }
];
