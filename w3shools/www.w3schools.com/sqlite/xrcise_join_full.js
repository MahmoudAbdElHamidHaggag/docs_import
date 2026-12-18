qobjects = [
  {
    draganddroptext: "<code>SELECT Customers.CustomerName, Orders.OrderID<br>FROM Customers<br>___ ___ Orders<br>ON Customers.CustomerID = Orders.CustomerID;</code>",
    draganddropquestion: "Drag and drop the correct parts to select all the records from both tables:",
    options: [
      "<code>JOIN</code>",
      "<code>FULL</code>",
      "<code>CROSS</code>",
      "<code>INNER</code>",
      "<code>ALL</code>",
      "<code>RIGHT</code>"
    ],
    correct: [1, 0]
  },
  {
    question: "Which records does FULL JOIN return?",
    options: [
      "Only the matching records",
      "All the records from both tables",
      "All the records from the left table"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_join_full1.htm"
  }
]
