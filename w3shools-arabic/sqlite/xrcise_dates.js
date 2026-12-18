qobjects = [
  {
    draganddroptext: "<code>SELECT ___('%Y-%m', OrderDate) AS Month,<br>&nbsp;&nbsp;COUNT(*)<br>FROM Orders<br>___ BY Month;</code>",
    draganddropquestion: "Drag and drop the correct parts to count the orders in each month:",
    options: [
      "<code>FORMAT</code>",
      "<code>month</code>",
      "<code>GROUP</code>",
      "<code>date</code>",
      "<code>strftime</code>",
      "<code>ORDER</code>"
    ],
    correct: [4, 2]
  },
  {
    question: "How are dates usually stored in SQLite?",
    options: [
      "In a column of the type DATE",
      "As text, like '1996-07-04'",
      "As images"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_dates1.htm"
  }
]
