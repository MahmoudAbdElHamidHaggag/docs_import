qobjects = [
  {
    question: "What is the value of <code>rest</code> after <code>var [first, ...rest] = [1, 2, 3];</code>?",
    options: [
      "<code>[2, 3]</code>",
      "<code>[1, 2, 3]</code>",
      "<code>3</code>",
      "<code>[3]</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_patterns1.htm"
  },
  {
    draganddroptext: "<code>if (point ___ [var x, var y]) { print(x); }</code>",
    draganddropquestion: "Complete the code so the block only runs if point is a list with two items.",
    options: [
      "is",
      "when",
      "match",
      "case"
    ],
    correct: [
      3
    ]
  },
  {
    question: "What does <code>var (:name, :age) = person;</code> do?",
    options: [
      "It creates a new record called person",
      "It creates the variables name and age from the named fields of the record",
      "It checks if person has the type String",
      "It changes the fields of the record"
    ],
    correct: 1
  }
];
