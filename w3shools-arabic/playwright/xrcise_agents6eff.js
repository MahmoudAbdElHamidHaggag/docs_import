qobjects = [
  {
    question: "Which Playwright agent explores your app and writes a test plan in the specs folder?",
    options: ["The planner","The generator","The healer","The seed test"],
    correct: 0
  },
  {
    fillintheblanks: "exercise_agents1.htm"
  },
  {
    draganddroptext: "<code>npx playwright init-agents --loop=___</code>",
    draganddropquestion: "Complete the command to set up the Playwright agents for Claude Code.",
    options: ["claude","test","seed","specs"],
    correct: [0]
  },
  {
    question: "The healer marked a test with test.fixme(). What should you do?",
    options: ["Look at it, because it can mean a real bug in your app","Delete the test, because it is broken","Nothing, a fixme test always passes","Run init-agents again"],
    correct: 0
  }
];
