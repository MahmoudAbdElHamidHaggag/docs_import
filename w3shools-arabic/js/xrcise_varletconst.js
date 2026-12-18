qobjects = [
  {
    question: "Which variable can be used after the if block?<br><code class='codeblock'>if (true) {<br>&nbsp;&nbsp;var firstName = \"John\";<br>&nbsp;&nbsp;let lastName = \"Doe\";<br>}</code>",
    options: [
      "Both <code>firstName</code> and <code>lastName</code>",
      "Only <code>firstName</code>",
      "Only <code>lastName</code>",
      "None of them"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_varletconst1.htm"
  },
  {
    question: "What happens when this code runs?<br><code class='codeblock'>let text = carName;<br>let carName = \"Volvo\";</code>",
    options: [
      "<code class='w3-codespan'>text</code> gets the value <code>\"Volvo\"</code>",
      "<code class='w3-codespan'>text</code> gets the value <code>undefined</code>",
      "It throws a <code>ReferenceError</code>"
    ],
    correct: 2
  },
  {
    question: "Which line causes an error?<br><code class='codeblock'>var a = 1;<br>var a = 2;<br>let b = 1;<br>let b = 2;</code>",
    options: [
      "<code>let b = 2;</code>",
      "<code>var a = 2;</code>",
      "No line. The code runs without errors."
    ],
    correct: 0
  }
]
