qobjects = [
  {
    draganddroptext: "<code>sqlite&gt; .headers on<br>sqlite&gt; .mode ___<br>sqlite&gt; ___ customers.csv<br>sqlite&gt; SELECT * FROM Customers;</code>",
    draganddropquestion: "Drag and drop the correct parts to export the customers to a CSV file:",
    options: [
      "<code>text</code>",
      "<code>excel</code>",
      "<code>.output</code>",
      "<code>.export</code>",
      "<code>.save</code>",
      "<code>csv</code>"
    ],
    correct: [5, 2]
  },
  {
    question: "Which sqlite3 command reads a CSV file into a table?",
    options: [
      ".read",
      ".load",
      ".import"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_import_export1.htm"
  }
]
