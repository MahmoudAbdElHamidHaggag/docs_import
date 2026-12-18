qobjects = [
  {
    question: "What is displayed when this code runs?<br><code class='codeblock'>let result;<br><br>setTimeout(function() {<br>&nbsp;&nbsp;result = 5;<br>}, 1000);<br><br>myDisplayer(result);</code>",
    options: [
      "<code>5</code>",
      "<code>1000</code>",
      "<code>undefined</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_async_callbacks1.htm"
  },
  {
    question: "In <code class='w3-codespan'>setTimeout(show, 1000)</code>, the callback <code class='w3-codespan'>show</code> runs later. What makes it asynchronous?",
    options: [
      "The callback function itself",
      "The <code>setTimeout()</code> API, which decides when to call the callback",
      "The name of the callback function"
    ],
    correct: 1
  }
]
