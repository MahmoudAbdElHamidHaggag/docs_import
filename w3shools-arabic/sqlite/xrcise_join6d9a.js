qobjects = [
  {
    draganddroptext: "<code>SELECT Orders.OrderID, Customers.CustomerName<br>FROM Orders<br>___ ___ Customers<br>___ Orders.CustomerID = Customers.CustomerID;</code>",
    draganddropquestion: "Drag and drop the correct parts to join the Orders table with the Customers table:",
    options: [
      "<code>JOIN</code>",
      "<code>IN</code>",
      "<code>ON</code>",
      "<code>INNER</code>",
      "<code>WITH</code>",
      "<code>UNION</code>",
      "<code>BY</code>"
    ],
    correct: [3, 0, 2]
  },
  {
    question: "Which join returns only the records that have matching values in both tables?",
    options: [
      "LEFT JOIN",
      "INNER JOIN",
      "FULL JOIN"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_join1.htm"
  }
]
