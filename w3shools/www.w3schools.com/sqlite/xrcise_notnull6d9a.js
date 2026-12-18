qobjects = [
  {
    draganddroptext: "<code>CREATE TABLE Members (<br>&nbsp;&nbsp;Name TEXT,<br>&nbsp;&nbsp;Level TEXT NOT ___ ___ 'Basic'<br>);</code>",
    draganddropquestion: "Drag and drop the correct parts to make sure Level always has a value, and is Basic when no value is given:",
    options: [
      "<code>DEFAULT</code>",
      "<code>IS</code>",
      "<code>NULL</code>",
      "<code>VALUE</code>",
      "<code>CHECK</code>",
      "<code>EMPTY</code>"
    ],
    correct: [2, 0]
  },
  {
    question: "What does NOT NULL do?",
    options: [
      "Makes sure all the values are different",
      "Makes sure the column always has a value",
      "Gives the column a default value"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_notnull1.htm"
  }
]
