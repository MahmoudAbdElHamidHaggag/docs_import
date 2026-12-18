qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>text</code>?<br><code class='codeblock'>const person = { name: \"Anna\" };<br>function greet(greeting, end) {<br>&nbsp;&nbsp;return greeting + \" \" + this.name + end;<br>}<br>let text = greet.apply(person, [\"Hello\", \"!\"]);</code>",
    options: [
      "<code>\"Hello undefined!\"</code>",
      "<code>\"Hello Anna!\"</code>",
      "<code>\"Hello Anna\"</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_function_apply1.htm"
  },
  {
    question: "When should you use <code class='w3-codespan'>apply()</code> instead of <code class='w3-codespan'>call()</code>?",
    options: [
      "When your arguments are already stored in an array",
      "When you want a new function that you can call later",
      "When the function has no parameters"
    ],
    correct: 0
  }
]
