qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>x</code>?<br><code class='codeblock'>function subtract(a, b) {<br>&nbsp;&nbsp;return a - b;<br>}<br><br>let x = subtract(5, 10);</code>",
    options: [
      "<code>5</code>",
      "<code>-5</code>",
      "<code>15</code>"
    ],
    correct: 1
  },
  {
    question: "What is the value of <code class='w3-codespan'>x</code>?<br><code class='codeblock'>function multiply(a, b) {<br>&nbsp;&nbsp;return a * b;<br>}<br><br>let x = multiply(4);</code>",
    options: [
      "<code>4</code>",
      "<code>0</code>",
      "<code>NaN</code>",
      "<code>undefined</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_function_arguments1.htm"
  },
  {
    question: "What does the rest parameter do in <code class='w3-codespan'>function sum(...args)</code>?",
    options: [
      "It collects all the arguments in an array named <code>args</code>",
      "It gives <code>args</code> a default value",
      "It allows the function to be called only one time"
    ],
    correct: 0
  },
  {
    question: "What happens when a function is called with fewer arguments than parameters?",
    options: [
      "JavaScript throws an error",
      "The missing parameters are set to <code>undefined</code>",
      "The missing parameters are set to <code>0</code>",
      "The function does not run"
    ],
    correct: 1
  }
]
