qobjects = [
  {
    draganddroptext: "<code>___ ___ ___<br>SELECT * FROM Customers<br>WHERE City = 'London';</code>",
    draganddropquestion: "Drag and drop the correct parts to see how SQLite will run the query:",
    options: [
      "<code>EXPLAIN</code>",
      "<code>INDEX</code>",
      "<code>QUERY</code>",
      "<code>SHOW</code>",
      "<code>ANALYZE</code>",
      "<code>DESCRIBE</code>",
      "<code>PLAN</code>"
    ],
    correct: [0, 2, 6]
  },
  {
    question: "What does EXPLAIN QUERY PLAN show?",
    options: [
      "The result of a query",
      "All the indexes",
      "How SQLite will run a query"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_create_index1.htm"
  }
]
