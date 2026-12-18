qobjects = [
  {
    draganddroptext: "<code>int x = 5 ___<br>cout &lt;&lt; x;</code>",
    draganddropquestion: "Drag and drop the correct symbol to fix the code.",
    options: [".", ";", ":", ",", "+"],
    correct: [1]
  },
  {
    draganddroptext: "<code>___ myVar = 10;<br>cout &lt;&lt; myVar;</code>",
    draganddropquestion: "Drag and drop the correct type to declare <code class='w3-codespan'>myVar</code> before using it.",
    options: ["double", "string", "cout", "return", "int"],
    correct: [4]
  },
  {
    question: "What does the error <code class='w3-codespan'>'myVar' was not declared in this scope</code> mean?",
    options: [
      "You assigned a string to an integer",
      "You forgot a semicolon",
      "You accessed memory after deleting it",
      "You used a variable before declaring it"
    ],
    correct: 3
  },
  {
    question: "Which line causes a compile-time error?",
    options: [
      "<code class='codeblock'>int x = 50;</code>",
      "<code class='codeblock'>int x = \"Hello\";</code>"
    ],
    correct: 1
  },
  {
    question: "Which habit helps avoid errors?",
    options: [
      "Always initialize your variables",
      "Ignore compiler messages and warnings",
      "Write very long functions without breaks",
      "Use cryptic variable names to save typing"
    ],
    correct: 0
  }
]
