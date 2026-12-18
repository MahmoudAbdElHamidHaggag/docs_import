qobjects = [
  {
    draganddroptext: "To create a database in MySQL, use the ___ statement.",
    draganddropquestion: "Drag and drop the correct SQL statement.",
    options: ["CREATE NEW DATABASE", "CREATE DATABASE", "NEW DATABASE", "MAKE DATABASE"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_mysql_create_db.htm"
  },
  {
    question: "Which of the following correctly creates a MySQL database named 'testdb'?",
    options: [
      "con.query('NEW DATABASE testdb', callback);",
      "con.query('CREATE DATABASE testdb', callback);",
      "con.execute('CREATE DATABASE testdb', callback);",
      "con.createDatabase('testdb', callback);"
    ],
    correct: 1
  }
];
