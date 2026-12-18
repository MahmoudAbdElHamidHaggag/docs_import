qobjects = [
  {
    draganddroptext: "<code>___ greeting = ___;<br>cout &lt;&lt; greeting;</code>",
    draganddropquestion: "Drag and drop the correct type and value to store the text <code class='w3-codespan'>Hello</code>.",
    options: ["string", "\"Hello\"", "'Hello'", "char", "Hello"],
    correct: [0, 1]
  },
  {
    draganddroptext: "<code>string firstName = \"John\";<br>string lastName = \"Doe\";<br>cout &lt;&lt; firstName ___ lastName;</code>",
    draganddropquestion: "Drag and drop the correct operator to combine two strings when printing.",
    options: ["+", "<<", "&", ">>"],
    correct: [0]
  },
  {
    question: "Which data type is used to store text?",
    options: [
      "<code class='w3-codespan'>string</code>",
      "<code class='w3-codespan'>char</code>",
      "<code class='w3-codespan'>text</code>",
      "<code class='w3-codespan'>bool</code>",
      "<code class='w3-codespan'>str</code>"
    ],
    correct: 0
  },
  {
    question: "How should a string be written?",
    options: [
      "Surrounded by single quotes (')",
      "Surrounded by double quotes (\")",
      "No quotes needed",
      "Surrounded by curly braces ({})"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_strings1.htm"
  }
]
