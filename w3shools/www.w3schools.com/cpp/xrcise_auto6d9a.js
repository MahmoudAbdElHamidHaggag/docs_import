qobjects = [
  {
    draganddroptext: "<code>___ myNum = 5;<br>cout &lt;&lt; myNum;</code>",
    draganddropquestion: "Drag and drop the correct keyword to automatically detect the type of a variable based on its value.",
    options: ["automatic", "auto", "int", "var", "type"],
    correct: [1]
  },
  {
    draganddroptext: "<code>___ myText = string(\"Hello\");<br>cout &lt;&lt; myText;</code>",
    draganddropquestion: "Drag and drop the correct keyword to declare a variable using automatic type deduction.",
    options: ["auto", "string", "var", "int"],
    correct: [0]
  },
  {
    question: "True or False:<br><code class='w3-codespan'>auto</code> can be used without assigning a value at the same time.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  },
  {
    question: "What is the type of <code class='w3-codespan'>x</code> in the following code?<br><code class='codeblock'>auto x = 5;</code>",
    options: [
      "<code class='w3-codespan'>int</code>",
      "<code class='w3-codespan'>double</code>",
      "<code class='w3-codespan'>float</code>",
      "<code class='w3-codespan'>string</code>"
    ],
    correct: 0
  },
  {
    question: "What will happen in the following code?<br><code class='codeblock'>auto x = 5; // int<br>x = 9.99;  // ?</code>",
    options: [
      "It will convert 9.99 to int",
      "It will cause a compiler error",
      "It will store 9.99 as a double",
      "It will round 9.99 and store as int"
    ],
    correct: 1
  }
]
