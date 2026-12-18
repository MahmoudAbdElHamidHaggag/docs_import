qobjects = [
  {
    draganddroptext: "<code>SELECT * FROM Customers<br>WHERE CustomerName ___ ___;</code>",
    draganddropquestion: "Drag and drop the correct parts to select the customers whose name starts with a capital A, but not a small a:",
    options: [
      "<code>=</code>",
      "<code>'A%'</code>",
      "<code>LIKE</code>",
      "<code>GLOB</code>",
      "<code>'A*'</code>",
      "<code>'a*'</code>"
    ],
    correct: [3, 4]
  },
  {
    question: "Which pattern finds the names that start with a capital A, but not a small a?",
    options: [
      "LIKE 'A%'",
      "GLOB 'A*'",
      "LIKE 'a%'"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_glob1.htm"
  }
]
