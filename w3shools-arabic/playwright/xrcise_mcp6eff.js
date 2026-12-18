qobjects = [
  {
    question: "What does the Playwright MCP server let an AI assistant do?",
    options: ["Control a real web browser through tools","Install Playwright browsers on your computer","Run your tests faster in CI","Read the source code of a website"],
    correct: 0
  },
  {
    fillintheblanks: "exercise_mcp1.htm"
  },
  {
    question: "How does the AI see the page when it uses Playwright MCP?",
    options: ["It reads an accessibility snapshot: a text list of the elements, each with a ref","It looks at a screenshot and guesses where the buttons are","It reads the CSS files of the page","It only sees the page title and URL"],
    correct: 0
  },
  {
    draganddroptext: "<code>- textbox \"New todo\" [ref=e13]<br>- button \"Add\" [ref=e15]<br><br>browser_type:<br>{ \"element\": \"New todo textbox\", \"target\": \"___\", \"text\": \"Buy milk\" }</code>",
    draganddropquestion: "The snapshot of the page has these two lines. Complete the browser_type call, so the AI types into the New todo box.",
    options: ["e13","e15","e20","e1"],
    correct: [0]
  }
];
