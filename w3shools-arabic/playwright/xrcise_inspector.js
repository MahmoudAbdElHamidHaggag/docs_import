qobjects = [
  {
    fillintheblanks: "exercise_inspector1.htm"
  },
  {
    draganddroptext: "<code>await page.getByLabel('Username').fill('student');<br>await page.___();<br>await page.getByLabel('Password').fill('w3schools');</code>",
    draganddropquestion: "Stop the test after the username is filled in, and open the Inspector.",
    options: ["pause", "stop", "debug", "wait"],
    correct: [0]
  },
  {
    question: "What does the slowMo launch option do?",
    options: [
      "Waits the given number of milliseconds after every action",
      "Makes the test timeout longer",
      "Runs only one worker",
      "Records a video of the test"
    ],
    correct: 0
  },
  {
    question: "Which button in the Inspector runs one action at a time?",
    options: [
      "Resume (F8)",
      "Step over (F10)",
      "Pick locator",
      "Record"
    ],
    correct: 1
  }
];
