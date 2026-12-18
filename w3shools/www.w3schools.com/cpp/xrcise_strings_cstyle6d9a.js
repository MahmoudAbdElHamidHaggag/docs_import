qobjects = [
  {
    draganddroptext: "<code>___ greeting[] = ___;<br>cout &lt;&lt; greeting;</code>",
    draganddropquestion: "Drag and drop the correct type and value to create a C-style string with the text <code class='w3-codespan'>Hello</code>.",
    options: ["char", "\"Hello\"", "string", "'Hello'", "bool"],
    correct: [0, 1]
  },
  {
    draganddroptext: "<code>char name[] = \"John\";<br>___ &lt;&lt; name;</code>",
    draganddropquestion: "Drag and drop the correct output object to display the C-style string <code class='w3-codespan'>name</code>.",
    options: ["write", "cin", "printf", "cout"],
    correct: [3]
  },
  {
    question: "How are C-style strings created?",
    options: [
      "Using <code class='w3-codespan'>char</code> arrays",
      "Using <code class='w3-codespan'>string</code> variables",
      "Using <code class='w3-codespan'>int</code> arrays",
      "Using <code class='w3-codespan'>bool</code> types"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>C++ supports both standard strings and C-style strings.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "Which of the following is a C-style string declaration?",
    options: [
      "<code class='w3-codespan'>char greeting[] = \"Hello\";</code>",
      "<code class='w3-codespan'>string greeting = \"Hello\";</code>",
      "<code class='w3-codespan'>int greeting[] = {\"Hello\"};</code>",
      "<code class='w3-codespan'>bool greeting = true;</code>"
    ],
    correct: 0
  }
]
