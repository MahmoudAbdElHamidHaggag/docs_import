qobjects = [
  {
    draganddroptext: "<code>SELECT Customers.CustomerName, Orders.OrderID<br>FROM Customers<br>___ ___ Orders<br>ON Customers.CustomerID = Orders.CustomerID;</code>",
    draganddropquestion: "Drag and drop the correct parts to select all the customers, and their orders if they have any:",
    options: [
      "<code>RIGHT</code>",
      "<code>JOIN</code>",
      "<code>LEFT</code>",
      "<code>INNER</code>",
      "<code>CROSS</code>",
      "<code>UNION</code>"
    ],
    correct: [2, 1]
  },
  {
    question: "In a LEFT JOIN, what do the columns from the right table contain when there is no match?",
    options: [
      "NULL",
      "0",
      "The values from the left table"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_join_left1.htm"
  }
]
