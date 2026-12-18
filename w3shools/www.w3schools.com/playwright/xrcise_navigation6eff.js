qobjects = [
  {
    question: "What is the default <code>waitUntil</code> value of <code>page.goto()</code>?",
    options: [
      "<code>'load'</code>",
      "<code>'domcontentloaded'</code>",
      "<code>'networkidle'</code>",
      "<code>'commit'</code>"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_navigation1.htm"
  },
  {
    draganddroptext: "<code>const popupPromise = page.waitForEvent('___');<br>await page.getByRole('button', { name: 'Open help window' }).click();<br>const popup = await popupPromise;</code>",
    draganddropquestion: "Complete the code to get the window that the button opens.",
    options: [
      "popup",
      "load",
      "click",
      "close"
    ],
    correct: [
      0
    ]
  },
  {
    question: "A link opens a new tab. When should you start waiting for the new page?",
    options: [
      "Before you click the link",
      "After you click the link",
      "After the test ends",
      "Never, Playwright switches to the new tab"
    ],
    correct: 0
  }
];
