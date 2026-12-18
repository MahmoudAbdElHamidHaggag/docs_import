qobjects = [
  {
    draganddroptext: "<code>cur.execute(<br>&nbsp;&nbsp;\"SELECT * FROM Customers WHERE CustomerID = ___\",<br>&nbsp;&nbsp;___<br>)</code>",
    draganddropquestion: "Drag and drop the correct parts to use a parameter, so the value can never become SQL code:",
    options: [
      "<code>{user_id}</code>",
      "<code>user_id</code>",
      "<code>%s</code>",
      "<code>(user_id)</code>",
      "<code>?</code>",
      "<code>(user_id,)</code>"
    ],
    correct: [4, 5]
  },
  {
    question: "What is the safe way to put user input into an SQL statement?",
    options: [
      "Join the input into the SQL text",
      "Use parameters, like ?",
      "Put the input in double quotes"
    ],
    correct: 1
  },
  {
    question: "Why does WHERE CustomerID = 105 OR 1=1 return all the customers?",
    options: [
      "Because 105 is a large number",
      "Because 1=1 is always true",
      "Because OR is not allowed in SQLite"
    ],
    correct: 1
  }
]
