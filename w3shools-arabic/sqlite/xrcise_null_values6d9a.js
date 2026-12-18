qobjects = [
  {
    draganddroptext: "<code>SELECT * FROM Customers<br>WHERE Address ___ ___;</code>",
    draganddropquestion: "Drag and drop the correct parts to select the customers that have no address:",
    options: [
      "<code>IS</code>",
      "<code>''</code>",
      "<code>EMPTY</code>",
      "<code>NONE</code>",
      "<code>NULL</code>",
      "<code>=</code>"
    ],
    correct: [0, 4]
  },
  {
    question: "Which condition finds the records with no value in the Address column?",
    options: [
      "Address = NULL",
      "Address IS NULL",
      "Address = ''"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_null_values1.htm"
  }
]
