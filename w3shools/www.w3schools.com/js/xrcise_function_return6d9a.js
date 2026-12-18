qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>result</code>?<br><code class='codeblock'>function multiply(a, b) {<br>&nbsp;&nbsp;return \"Done\";<br>&nbsp;&nbsp;return a * b;<br>}<br><br>let result = multiply(4, 3);</code>",
    options: [
      "<code>12</code>",
      "<code>\"Done\"</code>",
      "<code>undefined</code>"
    ],
    correct: 1
  },
  {
    question: "What is the value of <code class='w3-codespan'>result</code>?<br><code class='codeblock'>function multiply(a, b) {<br>&nbsp;&nbsp;let x = a * b;<br>}<br><br>let result = multiply(4, 3);</code>",
    options: [
      "<code>undefined</code>",
      "<code>12</code>",
      "<code>0</code>",
      "<code>x</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_js_function_return1.htm"
  }
]
