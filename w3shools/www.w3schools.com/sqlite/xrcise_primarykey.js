qobjects = [
  {
    draganddroptext: "<code>CREATE TABLE OrderLines (<br>&nbsp;&nbsp;OrderID INTEGER,<br>&nbsp;&nbsp;LineNumber INTEGER,<br>&nbsp;&nbsp;___ ___ (OrderID, LineNumber)<br>);</code>",
    draganddropquestion: "Drag and drop the correct parts to make OrderID and LineNumber together the primary key:",
    options: [
      "<code>KEY</code>",
      "<code>PRIMARY</code>",
      "<code>ID</code>",
      "<code>UNIQUE</code>",
      "<code>INDEX</code>",
      "<code>MAIN</code>"
    ],
    correct: [1, 0]
  },
  {
    question: "What happens when you insert a record without a value for an INTEGER PRIMARY KEY column?",
    options: [
      "You get an error",
      "SQLite gives it the next number automatically",
      "The value is NULL"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_primarykey1.htm"
  }
]
