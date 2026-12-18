qobjects = [
  {
    draganddroptext: "<code>SELECT * FROM Customers<br>WHERE Country ___ ___'Germany', 'France', 'UK'___;</code>",
    draganddropquestion: "Drag and drop the correct parts to select the customers from Germany, France or the UK:",
    options: [
      "<code>)</code>",
      "<code>[</code>",
      "<code>IN</code>",
      "<code>]</code>",
      "<code>BETWEEN</code>",
      "<code>(</code>",
      "<code>LIKE</code>"
    ],
    correct: [2, 5, 0]
  },
  {
    question: "Which condition is the same as Country = 'Norway' OR Country = 'France'?",
    options: [
      "Country IN ('Norway', 'France')",
      "Country BETWEEN 'Norway' AND 'France'",
      "Country LIKE 'Norway%France'"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_in1.htm"
  }
]
