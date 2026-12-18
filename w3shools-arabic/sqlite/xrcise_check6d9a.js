qobjects = [
  {
    draganddroptext: "<code>CREATE TABLE Bookings (<br>&nbsp;&nbsp;StartDate TEXT,<br>&nbsp;&nbsp;EndDate TEXT,<br>&nbsp;&nbsp;___ (EndDate ___ StartDate)<br>);</code>",
    draganddropquestion: "Drag and drop the correct parts to make sure that EndDate is not before StartDate:",
    options: [
      "<code>WHERE</code>",
      "<code>&gt;=</code>",
      "<code>CHECK</code>",
      "<code>IF</code>",
      "<code>&lt;</code>",
      "<code>&lt;=</code>"
    ],
    correct: [2, 1]
  },
  {
    question: "What does CHECK (Age >= 18) do?",
    options: [
      "Makes sure every age is 18 or more",
      "Sets every age to 18",
      "Counts the ages over 18"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_check1.htm"
  }
]
