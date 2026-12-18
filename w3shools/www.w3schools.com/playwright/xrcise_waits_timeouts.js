qobjects = [
  {
    question: "What is the default test timeout?",
    options: [
      "5 seconds",
      "30 seconds",
      "60 seconds",
      "No limit"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_waits_timeouts1.htm"
  },
  {
    draganddroptext: "<code>export default defineConfig({<br>&nbsp;&nbsp;expect: {<br>&nbsp;&nbsp;&nbsp;&nbsp;___: 10_000,<br>&nbsp;&nbsp;},<br>});</code>",
    draganddropquestion: "Complete the config to give every web-first assertion 10 seconds.",
    options: [
      "timeout",
      "actionTimeout",
      "navigationTimeout",
      "delay"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What does <code>test.slow()</code> do?",
    options: [
      "It makes the test timeout three times longer",
      "It slows down every action",
      "It skips the test",
      "It runs the test with one worker"
    ],
    correct: 0
  }
];
