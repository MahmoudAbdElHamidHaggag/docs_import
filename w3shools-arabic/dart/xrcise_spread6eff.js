qobjects = [
  {
    question: "What does the spread operator <code>...</code> do?",
    options: [
      "It puts all the items of a collection into a new literal",
      "It removes duplicates from a list",
      "It sorts a list",
      "It turns a list into a string"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_spread1.htm"
  },
  {
    draganddroptext: "<code>List&lt;String&gt;? extras; var pizza = ['cheese', ___extras];</code>",
    draganddropquestion: "Complete the code so it works even when <code>extras</code> is null.",
    options: [
      "...?",
      "...",
      "??",
      "?."
    ],
    correct: [
      0
    ]
  },
  {
    question: "What is printed by <code>print({...{'a': 1}, ...{'a': 2}});</code>?",
    options: [
      "<code>{a: 2}</code>",
      "<code>{a: 1}</code>",
      "<code>{a: 1, a: 2}</code>",
      "<code>{a: 3}</code>"
    ],
    correct: 0
  }
];
