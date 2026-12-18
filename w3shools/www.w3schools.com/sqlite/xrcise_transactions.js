qobjects = [
  {
    draganddroptext: "<code>BEGIN;<br>UPDATE Products SET Price = 10<br>WHERE ProductID = 1;<br>___ before_delete;<br>DELETE FROM Products WHERE ProductID = 2;<br>___ ___ before_delete;<br>COMMIT;</code>",
    draganddropquestion: "Drag and drop the correct parts to cancel the delete, but keep the price change:",
    options: [
      "<code>MARK</code>",
      "<code>SAVEPOINT</code>",
      "<code>UNDO</code>",
      "<code>RELEASE</code>",
      "<code>TO</code>",
      "<code>ROLLBACK</code>",
      "<code>BACK</code>"
    ],
    correct: [1, 5, 4]
  },
  {
    question: "Which statement saves the changes in a transaction?",
    options: [
      "SAVE",
      "COMMIT",
      "END SAVE"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_transactions1.htm"
  }
]
