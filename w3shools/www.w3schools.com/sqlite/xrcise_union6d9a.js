qobjects = [
  {
    draganddroptext: "<code>SELECT City FROM Customers<br>___<br>SELECT City FROM Suppliers<br>___ ___ City;</code>",
    draganddropquestion: "Drag and drop the correct parts to combine the cities from the two tables, without duplicates, sorted by city:",
    options: [
      "<code>UNION ALL</code>",
      "<code>ORDER</code>",
      "<code>BY</code>",
      "<code>SORTED</code>",
      "<code>JOIN</code>",
      "<code>SORT</code>",
      "<code>UNION</code>"
    ],
    correct: [6, 1, 2]
  },
  {
    question: "What does UNION do with duplicate rows?",
    options: [
      "Keeps them",
      "Removes them",
      "Gives an error"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_union1.htm"
  }
]
