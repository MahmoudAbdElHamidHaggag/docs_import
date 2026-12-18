qobjects = [
  {
    draganddroptext: "<code>SELECT * FROM Customers<br>WHERE CustomerName ___ ___;</code>",
    draganddropquestion: "Drag and drop the correct parts to select the customers whose name starts with a:",
    options: [
      "<code>IS</code>",
      "<code>'a%'</code>",
      "<code>LIKE</code>",
      "<code>'a_'</code>",
      "<code>=</code>",
      "<code>'%a'</code>"
    ],
    correct: [2, 1]
  },
  {
    question: "Which pattern finds the names that end with \"a\"?",
    options: [
      "'a%'",
      "'%a'",
      "'_a'"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_like1.htm"
  }
]
