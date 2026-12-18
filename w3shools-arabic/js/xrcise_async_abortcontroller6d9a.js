qobjects = [
  {
    question: "Which method cancels the operation that uses the controller's signal?",
    options: [
      "<code>controller.stop()</code>",
      "<code>controller.cancel()</code>",
      "<code>controller.abort()</code>",
      "<code>controller.signal()</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_async_abortcontroller1.htm"
  },
  {
    question: "An AbortController has been aborted. What should you do before you start the next request?",
    options: [
      "Call <code>abort()</code> again",
      "Create a new AbortController",
      "Set <code>controller.signal</code> to <code>true</code>"
    ],
    correct: 1
  }
]
