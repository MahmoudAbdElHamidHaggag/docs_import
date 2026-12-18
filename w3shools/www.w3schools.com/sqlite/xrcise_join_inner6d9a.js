qobjects = [
  {
    draganddroptext: "<code>SELECT OrderID, CustomerName<br>FROM Orders<br>___ Customers ___ (CustomerID);</code>",
    draganddropquestion: "Drag and drop the correct parts to join the tables with USING:",
    options: [
      "<code>JOIN</code>",
      "<code>ON</code>",
      "<code>USING</code>",
      "<code>BY</code>",
      "<code>WITH</code>",
      "<code>UNION</code>"
    ],
    correct: [0, 2]
  },
  {
    question: "What does INNER JOIN return?",
    options: [
      "All the records from both tables",
      "Only the records from the left table",
      "The records that have matching values in both tables"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_join_inner1.htm"
  }
]
