qobjects = [
  {
    draganddroptext: "<code>SELECT Customers.CustomerName,<br>&nbsp;&nbsp;___(Orders.OrderID, 'No orders')<br>FROM Customers<br>___ JOIN Orders<br>ON Customers.CustomerID = Orders.CustomerID;</code>",
    draganddropquestion: "Drag and drop the correct parts to show 'No orders' when OrderID is NULL:",
    options: [
      "<code>LEFT</code>",
      "<code>IFNULL</code>",
      "<code>NVL</code>",
      "<code>INNER</code>",
      "<code>ISNULL</code>",
      "<code>NULLIF</code>"
    ],
    correct: [1, 0]
  },
  {
    question: "What does COALESCE(NULL, NULL, 'Third') return?",
    options: [
      "NULL",
      "'Third'",
      "An error"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_null_functions1.htm"
  }
]
