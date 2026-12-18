qobjects = [
  {
    fillintheblanks: "exercise_screenshots_videos1.htm"
  },
  {
    question: "Which screenshot value takes a screenshot at the end of each failed test?",
    options: [
      "'on'",
      "'off'",
      "'only-on-failure'",
      "'on-first-retry'"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>const screenshot = await page.screenshot();<br>await testInfo.___('todo page', { body: screenshot, contentType: 'image/png' });</code>",
    draganddropquestion: "Complete the code to add the screenshot to the HTML report.",
    options: ["attach", "screenshot", "save", "add"],
    correct: [0]
  },
  {
    question: "Which folder does Playwright empty at the start of every run?",
    options: [
      "test-results",
      "tests",
      "screenshots",
      "node_modules"
    ],
    correct: 0
  }
];
