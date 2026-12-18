qobjects = [
  {
    draganddroptext: "<code>SELECT A.CustomerName, B.CustomerName<br>FROM Customers ___, Customers ___<br>WHERE A.CustomerID &lt;&gt; B.CustomerID<br>AND ___.City = B.City;</code>",
    draganddropquestion: "Drag and drop the correct parts to find the pairs of customers in the same city:",
    options: [
      "<code>A</code>",
      "<code>A</code>",
      "<code>JOIN</code>",
      "<code>SELF</code>",
      "<code>B</code>",
      "<code>C</code>"
    ],
    correct: [[0, 1], 4, [0, 1]]
  },
  {
    question: "What is a self join?",
    options: [
      "A join where a table is joined with itself",
      "A join that joins all the tables",
      "A join without a condition"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_join_self1.htm"
  }
]
