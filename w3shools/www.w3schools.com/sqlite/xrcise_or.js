qobjects = [
  {
    draganddroptext: "<code>SELECT * FROM Customers<br>WHERE Country = 'Germany'<br>___ Country ___ ___;</code>",
    draganddropquestion: "Drag and drop the correct parts to select the customers from Germany or Spain:",
    options: [
      "<code>OR</code>",
      "<code>=</code>",
      "<code>EQUALS</code>",
      "<code>AND</code>",
      "<code>ELSE</code>",
      "<code>'Spain'</code>",
      "<code>Spain</code>"
    ],
    correct: [0, 1, 5]
  },
  {
    question: "When does OR return a record?",
    options: [
      "Only when all the conditions are true",
      "When at least one condition is true",
      "Never"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_or1.htm"
  }
]
