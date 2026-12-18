qobjects = [
  {
    question: "What can you write after the arrow <code>=&gt;</code> in an arrow function?",
    options: [
      "Many statements",
      "Exactly one expression",
      "Only a <code>return</code> statement",
      "Only a <code>print()</code> call"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_arrow_functions1.htm"
  },
  {
    draganddroptext: "<code>String greet(String name) ___ 'Hello, $name!';</code>",
    draganddropquestion: "Complete the code so the function returns the greeting.",
    options: [
      "=&gt;",
      "return",
      "-&gt;",
      "=="
    ],
    correct: [
      0
    ]
  },
  {
    question: "What does <code>int add(int a, int b) =&gt; a + b;</code> mean?",
    options: [
      "The same as <code>int add(int a, int b) { a + b; }</code>",
      "The same as <code>int add(int a, int b) { print(a + b); }</code>",
      "The same as <code>int add(int a, int b) { return a + b; }</code>",
      "It is not valid Dart code"
    ],
    correct: 2
  }
];
