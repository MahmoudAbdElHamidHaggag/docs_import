qobjects = [
  {
    question: "Which command creates a new Playwright project?",
    options: [
      "<code>npm init playwright@latest</code>",
      "<code>npx playwright test</code>",
      "<code>npm install playwright-browsers</code>",
      "<code>node playwright init</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_get_started1.htm"
  },
  {
    draganddroptext: "<code>export default defineConfig({<br>&nbsp;&nbsp;___: './tests',<br>});</code>",
    draganddropquestion: "Complete the setting that tells Playwright which folder has your test files.",
    options: [
      "testDir",
      "projects",
      "reporter",
      "fullyParallel"
    ],
    correct: [
      0
    ]
  },
  {
    question: "Which Node.js version does Playwright 1.65 need?",
    options: [
      "Version 16 or newer",
      "Version 18 or newer",
      "Version 20 or newer",
      "Version 22 or newer"
    ],
    correct: 2
  }
];
