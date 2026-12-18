qobjects = [
  {
    question: "Which API starts concurrent work from synchronous code?",
    options: [
      "Thread.start()",
      "Process.fork()",
      "Task { ... }"
    ],
    correct: 2
  },
  {
    draganddroptext: "Task { let v = await ___ }",
    draganddropquestion: "Complete the code:",
    options: [
      "sleep()",
      "DispatchQueue.global()",
      "fetchValue()"      
    ],
    correct: [2]
  },
  {
    fillintheblanks: "exercise_concurrency1.htm"
  }
]
