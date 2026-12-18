qobjects = [
  {
    question: "<code>Object value = 42;</code> What does <code>print(value is num);</code> print?",
    options: [
      "<code>true</code>",
      "<code>false</code>",
      "An error",
      "<code>42</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_operators_type_test1.htm"
  },
  {
    draganddroptext: "<code>print(value ___ int);</code>",
    draganddropquestion: "Complete the code so it prints <code>true</code> when <code>value</code> is NOT an <code>int</code>.",
    options: [
      "is!",
      "!is",
      "as",
      "not"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What happens when you run <code>Object value = 42; String text = value as String;</code>?",
    options: [
      "<code>text</code> becomes <code>'42'</code>",
      "<code>text</code> becomes <code>null</code>",
      "The program stops with an error when it runs",
      "<code>text</code> becomes an empty string"
    ],
    correct: 2
  }
];
