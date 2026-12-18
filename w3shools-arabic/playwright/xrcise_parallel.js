qobjects = [
  {
    question: "What is a worker?",
    options: [
      "A separate process with its own browser",
      "A test file",
      "A browser tab",
      "A CI server"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_parallel1.htm"
  },
  {
    draganddroptext: "<code>test.describe.configure({ mode: '___' });</code>",
    draganddropquestion: "Make the tests in this file run one after the other, in the order they are written.",
    options: ["serial", "parallel", "default", "order"],
    correct: [0]
  },
  {
    question: "Which option splits the tests into parts, so several machines can run them?",
    options: [
      "--shard",
      "--workers",
      "--project",
      "--repeat-each"
    ],
    correct: 0
  }
];
