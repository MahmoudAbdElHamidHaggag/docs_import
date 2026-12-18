qobjects = [
  {
    draganddroptext: "<code>int num = 42;<br>int ___ ptr = &amp;num;</code>",
    draganddropquestion: "Drag and drop the correct symbol to declare a pointer to <code class='w3-codespan'>num</code>.",
    options: ["%", "&", "++", "*", "#"],
    correct: [3]
  },
  {
    draganddroptext: "<code>int num = 42;<br>int *ptr = &amp;num;<br>cout &lt;&lt; ___;</code>",
    draganddropquestion: "Drag and drop the correct expression to print the value pointed to by <code class='w3-codespan'>ptr</code>.",
    options: ["ptr", "*ptr", "&ptr"],
    correct: [1]
  },
  {
    question: "What does a pointer store in C++?",
    options: [
      "The memory address of another variable",
      "The value of another variable",
      "The data type of another variable",
      "The size of a variable"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_references3.htm"
  },
  {
    question: "True or False:<br>The type of a pointer must match the type of the variable it points to.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  }
]
