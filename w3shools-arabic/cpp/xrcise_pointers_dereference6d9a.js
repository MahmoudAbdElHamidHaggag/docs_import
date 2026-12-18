qobjects = [
  {
    draganddroptext: "<code>string food = \"Burger\";<br>string* ptr = &amp;food;<br>___ = \"Pizza\";</code>",
    draganddropquestion: "Drag and drop the correct expression to change the value of <code class='w3-codespan'>food</code> through its pointer.",
    options: ["*ptr", "ptr", "&ptr", "food"],
    correct: [0]
  },
  {
    question: "What does the following code output?<br><code class='codeblock'>string food = \"Burger\";<br>string* ptr = &food;<br>cout &lt;&lt; *ptr;</code>",
    options: [
      "Burger",
      "&food",
      "ptr",
      "Error"
    ],
    correct: 0
  },
  {
    question: "Which symbol is used for dereferencing in C++?",
    options: [
      "&",
      "*",
      ":",
      "+"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_dereference1.htm"
  }
]
