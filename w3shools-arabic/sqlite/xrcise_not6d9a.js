qobjects = [
  {
    draganddroptext: "<code>SELECT * FROM Customers<br>___ ___ Country = 'Spain';</code>",
    draganddropquestion: "Drag and drop the correct parts to select all the customers that are not from Spain:",
    options: [
      "<code>NOT</code>",
      "<code>NO</code>",
      "<code>WHERE</code>",
      "<code>EXCEPT</code>",
      "<code>IF</code>",
      "<code>IS</code>"
    ],
    correct: [2, 0]
  },
  {
    question: "Which condition selects the customers whose name does not start with A?",
    options: [
      "CustomerName NOT LIKE 'A%'",
      "CustomerName <> 'A'",
      "NOT CustomerName = 'A%'"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_not1.htm"
  }
]
