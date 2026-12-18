qobjects = [
  {
    draganddroptext: "<code>Define a tuple with name and age<br>let person: <code>___</code> = [\"John\", 30];</code>",
    draganddropquestion: "Drag and drop the correct type annotation for a tuple in TypeScript.",
    options: ["<code>[string, number]</code>", "<code>Array<string | number></code>", "<code>(string, number)</code>", "<code>string | number[]</code>"],
    correct: [0]
  },
  {
    question: "Which statement correctly defines a readonly tuple in TypeScript?",
    options: [
      "<code>const point: [readonly number, number] = [1, 2];</code>",
      "<code>const point: readonly [number, number] = [1, 2];</code>",
      "<code>const point: [number, number] readonly = [1, 2];</code>",
      "<code>const readonly point: [number, number] = [1, 2];</code>"
    ],
    correct: 1
  }
];
