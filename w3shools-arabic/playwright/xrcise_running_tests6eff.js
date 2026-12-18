qobjects = [
  {
    question: "Which command runs only the test that starts on line 12 of tests/login.spec.js?",
    options: [
      "<code>npx playwright test tests/login.spec.js:12</code>",
      "<code>npx playwright test tests/login.spec.js --line=12</code>",
      "<code>npx playwright test -g 12</code>",
      "<code>npx playwright test --list 12</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_running_tests1.htm"
  },
  {
    draganddroptext: "<code>npx playwright test --___=1</code>",
    draganddropquestion: "Complete the command to run one test at a time.",
    options: [
      "workers",
      "project",
      "headed",
      "list"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What does <code>npx playwright test --list</code> do?",
    options: [
      "It shows which tests would run, without running them",
      "It runs the tests one after the other",
      "It prints every step of every test",
      "It opens the HTML report"
    ],
    correct: 0
  }
];
