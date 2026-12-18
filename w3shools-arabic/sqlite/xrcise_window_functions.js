qobjects = [
  {
    draganddroptext: "<code>SELECT ProductName, Price,<br>&nbsp;&nbsp;AVG(Price) ___ (___ ___ CategoryID)<br>FROM Products;</code>",
    draganddropquestion: "Drag and drop the correct parts to show each product with the average price of its category:",
    options: [
      "<code>WITHIN</code>",
      "<code>GROUP</code>",
      "<code>BY</code>",
      "<code>OVER</code>",
      "<code>ORDER</code>",
      "<code>PARTITION</code>",
      "<code>IN</code>"
    ],
    correct: [3, 5, 2]
  },
  {
    question: "What is the difference between GROUP BY and a window function?",
    options: [
      "A window function keeps every row in the result",
      "GROUP BY keeps every row in the result",
      "There is no difference"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_window_functions1.htm"
  }
]
