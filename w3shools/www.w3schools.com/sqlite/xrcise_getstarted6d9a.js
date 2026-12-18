qobjects = [
  {
    draganddroptext: "<code>___ shop.db<br>sqlite&gt; ___</code>",
    draganddropquestion: "Drag and drop the correct parts to open the database file shop.db, and close sqlite3 again:",
    options: [
      "<code>sqlite3</code>",
      "<code>.quit</code>",
      "<code>mysql</code>",
      "<code>quit()</code>",
      "<code>open</code>",
      "<code>.close</code>"
    ],
    correct: [0, 1]
  },
  {
    question: "What is the name of the SQLite command line program?",
    options: [
      "mysql",
      "sqlite3",
      "sqlserver"
    ],
    correct: 1
  },
  {
    question: "What happens if you open a database file that does not exist?",
    options: [
      "You get an error",
      "SQLite opens the Northwind database",
      "SQLite creates a new, empty database"
    ],
    correct: 2
  }
]
