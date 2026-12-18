qobjects = [
  {
    draganddroptext: "<code>SELECT '{\"name\": \"Emil\"}' ___ ___;</code>",
    draganddropquestion: "Drag and drop the correct parts to read the name as an SQL value:",
    options: [
      "<code>&gt;&gt;</code>",
      "<code>-&gt;&gt;</code>",
      "<code>'$[name]'</code>",
      "<code>'$.name'</code>",
      "<code>-&gt;</code>",
      "<code>'name'</code>"
    ],
    correct: [1, 3]
  },
  {
    question: "What does the ->> operator return?",
    options: [
      "The value as JSON",
      "An SQL value, like text or a number",
      "The number of values"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_json1.htm"
  }
]
