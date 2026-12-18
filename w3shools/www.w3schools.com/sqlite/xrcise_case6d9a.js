qobjects = [
  {
    draganddroptext: "<code>SELECT ProductName,<br>___<br>&nbsp;&nbsp;WHEN Price &gt; 50 ___ 'Expensive'<br>&nbsp;&nbsp;___ 'Cheap'<br>END<br>FROM Products;</code>",
    draganddropquestion: "Drag and drop the correct parts to complete the CASE expression:",
    options: [
      "<code>ELSE</code>",
      "<code>OTHERWISE</code>",
      "<code>CASE</code>",
      "<code>DO</code>",
      "<code>SWITCH</code>",
      "<code>IF</code>",
      "<code>THEN</code>"
    ],
    correct: [2, 6, 0]
  },
  {
    question: "What does CASE return when no condition is true, and there is no ELSE?",
    options: [
      "0",
      "An empty text",
      "NULL"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_case1.htm"
  }
]
