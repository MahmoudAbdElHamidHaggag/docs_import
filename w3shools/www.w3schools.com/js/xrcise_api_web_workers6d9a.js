qobjects = [
  {
    question: "Which method does the code in the worker file use to send a message back to the HTML page?",
    options: [
      "<code>sendMessage()</code>",
      "<code>onmessage()</code>",
      "<code>postMessage()</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_api_web_workers1.htm"
  },
  {
    question: "How do you stop the web worker <code class='w3-codespan'>w</code> and free browser resources?",
    options: [
      "<code>w.stop();</code>",
      "<code>w.terminate();</code>",
      "<code>w.close();</code>",
      "<code>w.end();</code>"
    ],
    correct: 1
  },
  {
    question: "Web workers run in external files. Which of these can a web worker NOT access?",
    options: [
      "The <code>document</code> object",
      "The <code>postMessage()</code> method",
      "Its own variables"
    ],
    correct: 0
  }
]
