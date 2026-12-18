qobjects = [
  {
    question: "What does the cascade operator <code>..</code> let you do?",
    options: [
      "Do many operations on the same object, one after another",
      "Join two strings",
      "Create a range of numbers",
      "Check if a value is <code>null</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_cascade1.htm"
  },
  {
    draganddroptext: "<code>buffer<br>&nbsp;&nbsp;___write('Hello')<br>&nbsp;&nbsp;..write(' World');</code>",
    draganddropquestion: "<code>buffer</code> can be <code>null</code>. Complete the code so the whole cascade is skipped when it is <code>null</code>.",
    options: [
      "?..",
      "..",
      "?.",
      "!."
    ],
    correct: [
      0
    ]
  },
  {
    question: "What does <code>var numbers = [3, 1, 2]..sort();</code> store in <code>numbers</code>?",
    options: [
      "Nothing, the code does not run",
      "<code>null</code>",
      "The sorted list <code>[1, 2, 3]</code>",
      "The list <code>[3, 1, 2]</code>"
    ],
    correct: 2
  }
];
