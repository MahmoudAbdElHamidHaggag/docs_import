qobjects = [
  {
    draganddroptext: "<code>SELECT Customers.CustomerName, Orders.OrderID<br>FROM Customers<br>___ ___ Orders;</code>",
    draganddropquestion: "Drag and drop the correct parts to combine every customer with every order:",
    options: [
      "<code>JOIN</code>",
      "<code>EVERY</code>",
      "<code>UNION</code>",
      "<code>CROSS</code>",
      "<code>ALL</code>",
      "<code>WITH</code>"
    ],
    correct: [3, 0]
  },
  {
    question: "Table A has 4 rows, and table B has 5 rows. How many rows does A CROSS JOIN B return?",
    options: [
      "9",
      "20",
      "5"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_join_cross1.htm"
  }
]
