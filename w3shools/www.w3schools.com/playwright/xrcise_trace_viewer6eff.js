qobjects = [
  {
    question: "What file is a Playwright trace saved as?",
    options: [
      "trace.zip",
      "trace.json",
      "trace.html",
      "trace.webm"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_trace_viewer1.htm"
  },
  {
    draganddroptext: "<code>use: {<br>&nbsp;&nbsp;trace: '___',<br>},</code>",
    draganddropquestion: "Record a trace only when a failed test is retried for the first time.",
    options: ["on", "off", "on-first-retry", "retain-on-failure"],
    correct: [2]
  },
  {
    question: "Which tab in the Trace Viewer shows every request the page made?",
    options: [
      "Console",
      "Network",
      "Log",
      "Source"
    ],
    correct: 1
  }
];
