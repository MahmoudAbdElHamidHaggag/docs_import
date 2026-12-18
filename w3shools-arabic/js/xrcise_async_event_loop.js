qobjects = [
  {
    question: "In which order are the letters displayed?<br><code class='codeblock'>myDisplayer(\"A\");<br><br>Promise.resolve().then(function() {<br>&nbsp;&nbsp;myDisplayer(\"B\");<br>});<br><br>myDisplayer(\"C\");</code>",
    options: [
      "A B C",
      "B A C",
      "A C B"
    ],
    correct: 2
  },
  {
    question: "Both callbacks below are waiting to run. Which one runs first?<br><code class='codeblock'>setTimeout(function() {<br>&nbsp;&nbsp;myDisplayer(\"Timer\");<br>}, 0);<br><br>Promise.resolve().then(function() {<br>&nbsp;&nbsp;myDisplayer(\"Promise\");<br>});</code>",
    options: [
      "The timer callback, because it was added first",
      "The Promise callback, because it is in the Microtask Queue",
      "They run at the same time"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_js_async_event_loop1.htm"
  }
]
