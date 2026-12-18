qobjects = [
  {
    question: "Which statement about function definitions and function declarations is true?",
    options: [
      "They mean exactly the same thing.",
      "Arrow functions are not function definitions.",
      "Function definition is the general term. A function declaration is one specific way to define a function."
    ],
    correct: 2
  },
  {
    question: "What happens when this code runs?<br><code class='codeblock'>const sum = add(2, 3);<br><br>const add = function (a, b) {return a + b;};</code>",
    options: [
      "An error, because a function expression can not be called before it is defined",
      "<code>sum</code> becomes 5",
      "<code>sum</code> becomes <code>undefined</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_js_function_definition1.htm"
  },
  {
    question: "Which line defines a function with the <code class='w3-codespan'>Function()</code> constructor?",
    options: [
      "<code>const myFunction = Function(a, b) {return a * b};</code>",
      "<code>const myFunction = new Function(\"a\", \"b\", \"return a * b\");</code>",
      "<code>const myFunction = new function(\"a\", \"b\") {return a * b};</code>"
    ],
    correct: 1
  }
]
