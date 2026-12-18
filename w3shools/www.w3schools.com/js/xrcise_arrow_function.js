qobjects = [
  {
    question: "Which one of the following is a correct JavaScript arrow function?",
    options: [
      "<code>greeting => 'Hello World!';</code>",
      "<code>greeting = return => 'Hello World!';</code>",
      "<code>greeting = () => 'Hello World!';</code>"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code class='codeblock'>myfunc ___ ___ ___ {<br>&nbsp;&nbsp;let x = 5;<br>&nbsp;&nbsp;return x;<br>}</code>",
    draganddropquestion: "Insert the missing parts to complete the arrow function:",
    options: [
      "<code>==</code>",
      "<code>=></code>",
      "<code>()</code>",
      "<code>[]</code>",
      "<code>=</code>",
      "<code>{}</code>"
    ],
    correct: [4, 2, 1]
  },
  {
    question: "True or False.<br>You are not allowed to use parameters in arrow functions.",
    options: [
      "True",
      "False"
    ],
    correct: 1
  },
  {
    question: "What is one important difference between arrow functions and regular functions?",
    options: [
      "Arrow functions cannot return a value",
      "Arrow functions do not have their own <code>this</code>",
      "Arrow functions can only be called one time"
    ],
    correct: 1
  }
]