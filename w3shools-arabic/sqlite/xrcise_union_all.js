qobjects = [
  {
    draganddroptext: "<code>SELECT City FROM Customers<br>___ ___<br>SELECT City FROM Suppliers;</code>",
    draganddropquestion: "Drag and drop the correct parts to combine the cities from the two tables, with duplicates:",
    options: [
      "<code>DISTINCT</code>",
      "<code>AND</code>",
      "<code>JOIN</code>",
      "<code>UNION</code>",
      "<code>EVERY</code>",
      "<code>ALL</code>"
    ],
    correct: [3, 5]
  },
  {
    question: "What is the difference between UNION and UNION ALL?",
    options: [
      "UNION ALL keeps the duplicate rows",
      "UNION ALL removes the duplicate rows",
      "UNION ALL sorts the result"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_union_all1.htm"
  }
]
