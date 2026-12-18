qobjects = [
  {
    question: "Who owns a <code>static</code> field?",
    options: [
      "Each object has its own copy",
      "Only the first object that is created",
      "The class itself, so all objects share one copy",
      "The <code>main()</code> function"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_static1.htm"
  },
  {
    draganddroptext: "<code>class Game { static ___ int maxPlayers = 4; }</code>",
    draganddropquestion: "Complete the code to create a constant that belongs to the class.",
    options: [
      "var",
      "late",
      "get",
      "const"
    ],
    correct: [
      3
    ]
  },
  {
    question: "Why can a static method not use the normal fields of the class?",
    options: [
      "Because a static method has no object, so there is no <code>this</code>",
      "Because static methods cannot have parameters",
      "Because static methods can only return <code>void</code>",
      "Because normal fields are always private"
    ],
    correct: 0
  }
];
