qobjects = [
  {
    question: "Which of these is a function expression?",
    options: [
      "<code>function add(a, b) {return a + b;}</code>",
      "<code>add(2, 3);</code>",
      "<code>const add = function(a, b) {return a + b;};</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_function_expressions1.htm"
  },
  {
    question: "What happens when this code runs?<br><code class='codeblock'>let sum = add(2, 3);<br><br>const add = function(a, b) {return a + b;};</code>",
    options: [
      "<code>sum</code> becomes 5",
      "An error, because a function expression cannot be called before it is defined",
      "<code>sum</code> becomes undefined"
    ],
    correct: 1
  },
  {
    question: "Which type of function can be called before it is defined in the code?",
    options: [
      "A function expression stored in a <code>const</code>",
      "A function declaration",
      "Both of them"
    ],
    correct: 1
  },
  {
    question: "What is the difference between <code class='w3-codespan'>sayHello</code> and <code class='w3-codespan'>sayHello()</code>?",
    options: [
      "<code>sayHello</code> is the function itself, <code>sayHello()</code> calls the function and gives its result",
      "<code>sayHello</code> calls the function, <code>sayHello()</code> is the function itself",
      "There is no difference"
    ],
    correct: 0
  }
]
