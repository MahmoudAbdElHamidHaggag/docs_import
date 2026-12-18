qobjects = [
  {
    draganddroptext: "<code>async function fetchData(): <code>___</code><string> {<br>&nbsp;&nbsp;const response = await fetch('https://api.example.com');<br>&nbsp;&nbsp;return response.text();<br>}</code>",
    draganddropquestion: "Drag and drop the correct return type for an async function in TypeScript.",
    options: ["<code>Async</code>", "<code>Future</code>", "<code>Task</code>", "<code>Promise</code>"],
    correct: [3]
  },
  {
    fillintheblanks: "exercise_async1.htm"
  },
  {
    question: "How do you correctly type a callback function for an asynchronous operation in TypeScript?",
    options: [
      "<code>(error: Error | null, result?: string) => void</code>",
      "<code>function(error, result): void</code>",
      "<code>(result: string) => null</code>",
      "<code>async (result) => any</code>"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>const promises = [Promise.resolve(1), Promise.resolve('hello')];<br>const results: <code>___</code> = await Promise.all(promises);</code>",
    draganddropquestion: "Drag and drop the correct type for the results of Promise.all with mixed promise types.",
    options: ["<code>Promise<number | string>[]</code>", "<code>(number | string)[]</code>", "<code>Array<number | string></code>", "<code>[number, string]</code>"],
    correct: [1]
  }
];
