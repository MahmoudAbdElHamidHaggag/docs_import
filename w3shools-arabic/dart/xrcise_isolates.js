qobjects = [
  {
    question: "When should you use an isolate?",
    options: [
      "When the program must do a long, heavy calculation",
      "When the program waits for a timer",
      "For every function in the program",
      "When the program prints text"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_isolates1.htm"
  },
  {
    draganddroptext: "<code>import '___';</code>",
    draganddropquestion: "Complete the import that you need for <code>Isolate.run()</code>.",
    options: [
      "dart:async",
      "dart:isolate",
      "dart:core",
      "dart:thread"
    ],
    correct: [
      1
    ]
  },
  {
    question: "Do isolates share variables with each other?",
    options: [
      "Yes, all isolates share all variables",
      "Yes, but only top-level variables",
      "No, each isolate has its own memory",
      "Yes, but only <code>final</code> variables"
    ],
    correct: 2
  }
];
