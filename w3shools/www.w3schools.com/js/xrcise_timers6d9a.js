qobjects = [
  {
    question: "Which function runs a function repeatedly, with a fixed delay between each run?",
    options: [
      "<code>setTimeout()</code>",
      "<code>clearInterval()</code>",
      "<code>setInterval()</code>",
      "<code>clearTimeout()</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_timers1.htm"
  },
  {
    question: "In which order is the text written to the console?<br><code class='codeblock'>console.log(\"Start\");<br>setTimeout(function() {console.log(\"Timer\")}, 0);<br>console.log(\"End\");</code>",
    options: [
      "Start, Timer, End",
      "Start, End, Timer",
      "Timer, Start, End"
    ],
    correct: 1
  },
  {
    question: "What does <code class='w3-codespan'>showMessage</code> get when the timer runs?<br><code class='codeblock'>setTimeout(showMessage, 2000, \"Hello\", \"John\");</code>",
    options: [
      "The two arguments <code>\"Hello\"</code> and <code>\"John\"</code>",
      "No arguments",
      "Only the argument <code>2000</code>"
    ],
    correct: 0
  }
]
