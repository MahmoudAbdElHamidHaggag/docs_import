qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>x</code>?<br><code class='codeblock'>function multiply(a, b) {<br>&nbsp;&nbsp;return a * b;<br>}<br>const triple = multiply.bind(null, 3);<br>let x = triple(5);</code>",
    options: [
      "<code>5</code>",
      "<code>8</code>",
      "<code>15</code>",
      "<code>NaN</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_function_bind1.htm"
  },
  {
    question: "What happens to the original <code class='w3-codespan'>greet</code> function after this line?<br><code class='codeblock'>const greetJohn = greet.bind({ name: \"John\" });</code>",
    options: [
      "Nothing. bind() returns a new function, and the original function is not changed.",
      "It now always uses John as this.",
      "It runs immediately, with John as this."
    ],
    correct: 0
  }
]
