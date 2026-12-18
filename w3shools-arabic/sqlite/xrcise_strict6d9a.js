qobjects = [
  {
    draganddroptext: "<code>CREATE TABLE Items (<br>&nbsp;&nbsp;Name TEXT,<br>&nbsp;&nbsp;Extra ___<br>) ___;</code>",
    draganddropquestion: "Drag and drop the correct parts to make a STRICT table, with a column that can hold any type of value:",
    options: [
      "<code>ANY</code>",
      "<code>STRICT</code>",
      "<code>ALL</code>",
      "<code>TYPED</code>",
      "<code>CHECK</code>",
      "<code>MIXED</code>"
    ],
    correct: [0, 1]
  },
  {
    question: "What happens when you insert a value of the wrong type into a STRICT table?",
    options: [
      "SQLite gives an error",
      "SQLite stores it anyway",
      "SQLite turns it into NULL"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_strict1.htm"
  }
]
