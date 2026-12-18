qobjects = [
  {
    draganddroptext: "<code>CREATE TABLE Persons (<br>&nbsp;&nbsp;LastName TEXT ___ ___,<br>&nbsp;&nbsp;City TEXT ___ 'Oslo'<br>);</code>",
    draganddropquestion: "Drag and drop the correct parts to make LastName required, and give City a default value:",
    options: [
      "<code>IS</code>",
      "<code>NULL</code>",
      "<code>UNIQUE</code>",
      "<code>DEFAULT</code>",
      "<code>EMPTY</code>",
      "<code>NOT</code>",
      "<code>CHECK</code>"
    ],
    correct: [5, 1, 3]
  },
  {
    question: "When are the constraints of a table usually written in SQLite?",
    options: [
      "When the table is created",
      "When the data is selected",
      "When the database is closed"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_constraints1.htm"
  }
]
