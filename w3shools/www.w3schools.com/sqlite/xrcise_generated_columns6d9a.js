qobjects = [
  {
    draganddroptext: "<code>CREATE TABLE Lines (<br>&nbsp;&nbsp;Price REAL,<br>&nbsp;&nbsp;Quantity INTEGER,<br>&nbsp;&nbsp;Total REAL GENERATED ALWAYS ___<br>&nbsp;&nbsp;&nbsp;&nbsp;(Price * Quantity) ___<br>);</code>",
    draganddropquestion: "Drag and drop the correct parts to make Total a generated column that is saved in the file:",
    options: [
      "<code>=</code>",
      "<code>SAVED</code>",
      "<code>STORED</code>",
      "<code>VIRTUALLY</code>",
      "<code>IS</code>",
      "<code>AS</code>"
    ],
    correct: [5, 2]
  },
  {
    question: "Can you insert your own value into a generated column?",
    options: [
      "Yes",
      "No",
      "Only with STORED"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_generated_columns1.htm"
  }
]
