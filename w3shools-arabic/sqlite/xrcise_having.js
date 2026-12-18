qobjects = [
  {
    draganddroptext: "<code>SELECT COUNT(CustomerID), Country<br>FROM Customers<br>___ BY Country<br>___ COUNT(CustomerID) &gt; 5;</code>",
    draganddropquestion: "Drag and drop the correct parts to list the countries with more than 5 customers:",
    options: [
      "<code>GROUP</code>",
      "<code>IF</code>",
      "<code>WHERE</code>",
      "<code>SORT</code>",
      "<code>ORDER</code>",
      "<code>HAVING</code>"
    ],
    correct: [0, 5]
  },
  {
    question: "Why can you not use WHERE COUNT(CustomerID) > 5?",
    options: [
      "WHERE cannot use aggregate functions",
      "COUNT() does not exist",
      "WHERE must come after GROUP BY"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_having1.htm"
  }
]
