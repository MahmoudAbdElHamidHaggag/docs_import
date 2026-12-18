qobjects = [
  {
    question: "What happens when you run <code>int.parse('abc')</code>?",
    options: [
      "It returns <code>0</code>",
      "It returns <code>null</code>",
      "It stops the program with a <code>FormatException</code>",
      "It returns the string <code>'abc'</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_type_conversion1.htm"
  },
  {
    draganddroptext: "<code>var number = int.___('hello');</code>",
    draganddropquestion: "Complete the code so it returns null instead of stopping the program when the text is not a number.",
    options: [
      "tryParse",
      "parse",
      "toInt",
      "toString"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What does <code>print(7.9.toInt());</code> print?",
    options: [
      "<code>8</code>",
      "<code>7</code>",
      "<code>7.0</code>",
      "<code>8.0</code>"
    ],
    correct: 1
  }
];
