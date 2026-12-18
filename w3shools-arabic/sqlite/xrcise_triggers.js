qobjects = [
  {
    draganddroptext: "<code>CREATE TRIGGER CheckPrice<br>BEFORE UPDATE OF Price ON Products<br>WHEN ___.Price &lt; 0<br>BEGIN<br>&nbsp;&nbsp;SELECT ___(ABORT, 'Price cannot be negative');<br>END;</code>",
    draganddropquestion: "Drag and drop the correct parts to stop the update with an error message when the new price is negative:",
    options: [
      "<code>THROW</code>",
      "<code>NEW</code>",
      "<code>ERROR</code>",
      "<code>STOP</code>",
      "<code>OLD</code>",
      "<code>RAISE</code>"
    ],
    correct: [1, 5]
  },
  {
    question: "When does a trigger run?",
    options: [
      "When you call it by its name",
      "Automatically, when a table is changed",
      "Once a day"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_triggers1.htm"
  }
]
