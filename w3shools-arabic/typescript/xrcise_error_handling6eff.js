qobjects = [
  {
    draganddroptext: "<code>function processData(data: string | null): string {<br>&nbsp;&nbsp;if (<code>___</code>) {<br>&nbsp;&nbsp;&nbsp;&nbsp;throw new Error('Data cannot be null');<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;return data.toUpperCase();<br>}",
    draganddropquestion: "Drag and drop the correct null check condition.",
    options: ["<code>data == null</code>", "<code>!data</code>", "<code>data === null</code>", "<code>data instanceof null</code>"],
    correct: [2]
  },
  {
    fillintheblanks: "exercise_error_handling1.htm"
  },
  {
    question: "Which is the best practice for error handling in TypeScript async functions?",
    options: [
      "Using .catch() with callbacks",
      "Using the global error event",
      "Using process.on('error')",
      "Using try/catch blocks with async/await"
    ],
    correct: 3
  },
  {
    draganddroptext: "<code>class CustomError <code>___</code> Error {<br>&nbsp;&nbsp;constructor(message: string) {<br>&nbsp;&nbsp;&nbsp;&nbsp;super(message);<br>&nbsp;&nbsp;&nbsp;&nbsp;this.name = \"CustomError\";<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword for creating a custom error class.",
    options: ["<code>extends</code>", "<code>implements</code>", "<code>inherits</code>", "<code>instanceof</code>"],
    correct: [0]
  }
];
