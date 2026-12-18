qobjects = [
  {
    question: "Which variable can hold <code>null</code>?",
    options: [
      "<code>String name;</code>",
      "<code>String? name;</code>",
      "<code>final String name;</code>",
      "<code>String! name;</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_null_safety1.htm"
  },
  {
    draganddroptext: "<code>if (age ___ null) { print(age + 1); }</code>",
    draganddropquestion: "Complete the null check so Dart allows <code>age + 1</code> inside the block.",
    options: [
      "!=",
      "==",
      "??",
      "="
    ],
    correct: [
      0
    ]
  },
  {
    question: "What happens when you use <code>!</code> on a value that is <code>null</code>?",
    options: [
      "The value becomes <code>0</code>",
      "Nothing, the line is skipped",
      "The compiler shows an error before the program runs",
      "The program stops with an error when it runs"
    ],
    correct: 3
  }
];
