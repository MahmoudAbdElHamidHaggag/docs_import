qobjects = [
  {
    question: "What does defineConfig() do?",
    options: [
      "It lets your editor check the option names and show help for them",
      "It starts the browser",
      "It runs the tests",
      "It creates the tests folder"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_config1.htm"
  },
  {
    question: "baseURL is 'https://www.w3schools.com/playwright/practice/'. Where does page.goto('/todo.html') go?",
    options: [
      "https://www.w3schools.com/playwright/practice/todo.html",
      "https://www.w3schools.com/todo.html",
      "Nowhere, it throws an error",
      "http://localhost/todo.html"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>webServer: {<br>&nbsp;&nbsp;command: 'npm run start',<br>&nbsp;&nbsp;___: 'http://localhost:3000',<br>},</code>",
    draganddropquestion: "Complete the option that tells Playwright which URL to wait for before the tests start.",
    options: ["url", "baseURL", "command", "server"],
    correct: [0]
  }
];
