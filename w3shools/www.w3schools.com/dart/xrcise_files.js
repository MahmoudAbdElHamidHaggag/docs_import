qobjects = [
  {
    question: "What does <code>writeAsStringSync()</code> do when the file already exists?",
    options: [
      "It adds the text at the end",
      "It throws an error",
      "It does nothing",
      "It replaces the old content"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_files1.htm"
  },
  {
    draganddroptext: "<code>file.writeAsStringSync('Eggs\\n', mode: FileMode.___);</code>",
    draganddropquestion: "Complete the code to add the text at the end of the file, instead of replacing the old content.",
    options: [
      "append",
      "add",
      "end",
      "write"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What does <b>Sync</b> at the end of a method name, like <code>readAsStringSync()</code>, mean?",
    options: [
      "The method returns a future",
      "The program waits until the work is done",
      "The method runs in a new isolate",
      "The method only works in a web browser"
    ],
    correct: 1
  }
];
