qobjects = [
  {
    draganddroptext: "<code>CREATE TABLE Notes (<br>&nbsp;&nbsp;Note TEXT,<br>&nbsp;&nbsp;Created TEXT ___ ___<br>);</code>",
    draganddropquestion: "Drag and drop the correct parts to give the Created column the current date as default value:",
    options: [
      "<code>CURRENT_DATE</code>",
      "<code>VALUE</code>",
      "<code>DEFAULT</code>",
      "<code>CHECK</code>",
      "<code>NOW</code>",
      "<code>TODAY</code>"
    ],
    correct: [2, 0]
  },
  {
    question: "When is the DEFAULT value used?",
    options: [
      "Always",
      "When an insert does not give a value for the column",
      "When the value is wrong"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_default1.htm"
  }
]
