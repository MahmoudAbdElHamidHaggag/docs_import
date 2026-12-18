qobjects = [
  {
    fillintheblanks: "exercise_reporters_files1.htm"
  },
  {
    question: "In the stats at the end of the JSON file, what does unexpected count?",
    options: [
      "Failed tests",
      "Passed tests",
      "Skipped tests",
      "Retried tests"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>npx playwright ___ --reporter=html ./all-blob-reports</code>",
    draganddropquestion: "Complete the command to merge the blob reports from all shards into one HTML report.",
    options: ["merge-reports", "show-report", "test", "show-trace"],
    correct: [0]
  },
  {
    question: "Which reporter writes an XML file that most CI servers, like Jenkins, can read?",
    options: [
      "junit",
      "json",
      "blob",
      "dot"
    ],
    correct: 0
  }
];
