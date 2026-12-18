qobjects = [
  {
    draganddroptext: "<code>SELECT ___(CustomerID), Country<br>FROM Customers<br>___ ___ Country;</code>",
    draganddropquestion: "Drag and drop the correct parts to count the customers in each country:",
    options: [
      "<code>COUNT</code>",
      "<code>BY</code>",
      "<code>ORDER</code>",
      "<code>SUM</code>",
      "<code>EACH</code>",
      "<code>GROUP</code>",
      "<code>SORT</code>"
    ],
    correct: [0, 5, 1]
  },
  {
    question: "What is GROUP BY usually used with?",
    options: [
      "INSERT INTO",
      "DROP TABLE",
      "Aggregate functions, like COUNT() and SUM()"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_groupby1.htm"
  }
]
