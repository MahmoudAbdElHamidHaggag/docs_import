qobjects = [
  {
    question: "Which method saves the cookies and localStorage of a browser context to a file?",
    options: ["page.saveState()","context.storageState()","context.cookies()","page.evaluate()"],
    correct: 1
  },
  {
    fillintheblanks: "exercise_authentication1.htm"
  },
  {
    question: "Why should you add playwright/.auth to .gitignore?",
    options: ["The file is too big for git","The file can contain real session cookies or tokens","Playwright deletes the folder after each run","Git cannot store JSON files"],
    correct: 1
  },
  {
    draganddroptext: "<code>test.___({ storageState: { cookies: [], ___: [] } });</code>",
    draganddropquestion: "Complete the code to run the tests in this file as a logged-out visitor.",
    options: ["use","extend","origins","localStorage"],
    correct: [0,2]
  }
];
