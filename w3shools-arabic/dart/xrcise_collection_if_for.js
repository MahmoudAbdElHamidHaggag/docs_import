qobjects = [
  {
    question: "What is printed by <code>var x = true; print(['a', if (x) 'b', 'c']);</code>?",
    options: [
      "<code>[a, b, c]</code>",
      "<code>[a, c]</code>",
      "<code>[b]</code>",
      "<code>[a, true, c]</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_collection_if_for1.htm"
  },
  {
    draganddroptext: "<code>var passed = [for (var s in scores) ___ (s &gt;= 50) s];</code>",
    draganddropquestion: "Complete the code to keep only the scores that are 50 or higher.",
    options: [
      "if",
      "for",
      "while",
      "else"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Where can you use collection if and collection for?",
    options: [
      "In list, set and map literals",
      "Only in list literals",
      "Only inside the <code>main()</code> function",
      "Only in map literals"
    ],
    correct: 0
  }
];
