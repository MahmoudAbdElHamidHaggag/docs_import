qobjects = [
  {
    draganddroptext: "<code>SELECT SupplierName FROM Suppliers<br>WHERE ___ (<br>&nbsp;&nbsp;SELECT ProductName FROM Products<br>&nbsp;&nbsp;WHERE Products.SupplierID = Suppliers.SupplierID<br>&nbsp;&nbsp;AND Price ___ 20<br>);</code>",
    draganddropquestion: "Drag and drop the correct parts to list the suppliers that have a product with a price less than 20:",
    options: [
      "<code>ANY</code>",
      "<code>&gt;</code>",
      "<code>&lt;</code>",
      "<code>EXISTS</code>",
      "<code>IN</code>",
      "<code>IS</code>"
    ],
    correct: [3, 2]
  },
  {
    question: "When is EXISTS true?",
    options: [
      "When the subquery returns no records",
      "When the subquery returns one or more records",
      "When the table exists"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_exists1.htm"
  }
]
