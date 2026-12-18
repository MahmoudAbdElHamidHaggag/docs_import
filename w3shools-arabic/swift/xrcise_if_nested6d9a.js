qobjects = [
  {
    question: "What is the output for the code below?<br><code>let isLoggedIn = true, isAdmin = false<br>if isLoggedIn {<br>&nbsp;&nbsp;if isAdmin { print(\"Admin panel\") }<br>else { print(\"Limited access\") }<br>}</code>",
    options: [
      "<code>Admin panel</code>",
      "<code>Limited access</code>",
      "<code>Access denied</code>"
    ],
    correct: 1
  },
  {
    draganddroptext: "let isLoggedIn = true, isAdmin = false<br>if isLoggedIn { ___ isAdmin { print(\"Admin panel\") } else { print(\"Limited access\") } }",
    draganddropquestion: "Fill in the keyword to start the inner condition:",
    options: [
      "<code>if</code>",
      "<code>when</code>",
      "<code>guard</code>"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_if_nested1.htm"
  }
]
