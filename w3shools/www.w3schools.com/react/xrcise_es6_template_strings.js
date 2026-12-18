const qobjects = [
  {
    draganddroptext: "<code>const name = 'John';<br>const age = 30;<br><br>const message = ___ Hello, ${___}!<br>You are ${___} years old. ___;</code>",
    draganddropquestion: "Complete the code to create a template string:",
    options: [
      "<code>`</code>",
      "<code>name</code>",
      "<code>age</code>",
      "<code>'</code>",
      "<code>\"</code>",
      "<code>message</code>",
      "<code>`</code>"
    ],
    correct: [[0, 6], 1, 2, [0, 6]]
  },
  {
    question: "Which character is used to create template strings?",
    options: [
      "<code>'</code> (single quotes)",
      "<code>\"</code> (double quotes)",
      "<code>`</code> (backticks)",
      "<code>/</code> (forward slash)"
    ],
    correct: 2
  },
  {
    question: "How do you insert expressions in template strings?",
    options: [
      "<code>{expression}</code>",
      "<code>${expression}</code>",
      "<code>#{expression}</code>",
      "<code>@{expression}</code>"
    ],
    correct: 1
  }
];
