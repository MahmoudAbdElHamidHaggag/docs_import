qobjects = [
  {
    question: "A test file has two tests, and the config has three projects. How many test runs does npx playwright test make?",
    options: [
      "2",
      "3",
      "5",
      "6"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_browsers_projects1.htm"
  },
  {
    draganddroptext: "<code>{<br>&nbsp;&nbsp;name: 'chromium',<br>&nbsp;&nbsp;use: { ...devices['Desktop Chrome'] },<br>&nbsp;&nbsp;___: ['setup'],<br>},</code>",
    draganddropquestion: "Make the chromium project run after the setup project.",
    options: ["dependencies", "testMatch", "projects", "before"],
    correct: [0]
  },
  {
    question: "Which browser engine does Apple Safari use?",
    options: [
      "Chromium",
      "Firefox",
      "WebKit"
    ],
    correct: 2
  }
];
