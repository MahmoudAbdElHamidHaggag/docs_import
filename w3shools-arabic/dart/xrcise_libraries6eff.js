qobjects = [
  {
    question: "Which library does Dart import into every file for you?",
    options: [
      "<code>dart:math</code>",
      "<code>dart:core</code>",
      "<code>dart:io</code>",
      "<code>dart:async</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_libraries1.htm"
  },
  {
    draganddroptext: "<code>import 'dart:math' ___ math;</code>",
    draganddropquestion: "Complete the code to give the library the prefix <code>math</code>.",
    options: [
      "show",
      "hide",
      "as",
      "with"
    ],
    correct: [
      2
    ]
  },
  {
    question: "What does <code>import 'dart:math' show max;</code> do?",
    options: [
      "It imports everything except <code>max</code>",
      "It prints the value of <code>max</code>",
      "It gives the library the prefix <code>max</code>",
      "It imports only <code>max</code> from the library"
    ],
    correct: 3
  }
];
