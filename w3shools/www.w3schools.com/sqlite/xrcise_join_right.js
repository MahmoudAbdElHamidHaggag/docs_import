qobjects = [
  {
    draganddroptext: "<code>SELECT Orders.OrderID, Employees.LastName<br>FROM Orders<br>___ ___ Employees<br>ON Orders.EmployeeID = Employees.EmployeeID;</code>",
    draganddropquestion: "Drag and drop the correct parts to select all the employees, and the orders they have handled:",
    options: [
      "<code>CROSS</code>",
      "<code>UNION</code>",
      "<code>RIGHT</code>",
      "<code>INNER</code>",
      "<code>JOIN</code>",
      "<code>LEFT</code>"
    ],
    correct: [2, 4]
  },
  {
    question: "Which table does RIGHT JOIN return all the records from?",
    options: [
      "The left table",
      "The right table",
      "Both tables"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_join_right1.htm"
  }
]
