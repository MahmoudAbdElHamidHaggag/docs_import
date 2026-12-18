qobjects = [
  {
    question: "A long calculation freezes the page. Does it help to run the calculation inside an async function?",
    options: [
      "Yes, async functions run on a separate thread",
      "Yes, if you add <code>await</code> before the calculation",
      "No, async code still runs on the main thread. Use a Web Worker"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_async_webworkers1.htm"
  },
  {
    question: "Which function lets a worker stop itself, from inside the worker thread?",
    options: [
      "<code>worker.terminate()</code>",
      "<code>close()</code>",
      "<code>abort()</code>",
      "<code>stop()</code>"
    ],
    correct: 1
  }
]
