qobjects = [
  {
    draganddroptext: "<code>function greet(name: string): <code>___</code> {<br>&nbsp;&nbsp;return `Hello, ${name}`;<br>}</code>",
    draganddropquestion: "Drag and drop the correct return type for this function.",
    options: ["<code>void</code>", "<code>string</code>", "<code>any</code>", "<code>Object</code>"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_functions1.htm"
  },
  {
    question: "Which is the correct way to define a function that takes optional parameters in TypeScript?",
    options: [
      "<code>function greet(name?: string) { }</code>",
      "<code>function greet(name: string | null) { }</code>",
      "<code>function greet(name: optional string) { }</code>",
      "<code>function greet(name: string = undefined) { }</code>"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>function multiply(a: number, b: number, c?: number): number {<br>&nbsp;&nbsp;return c ? a * b * c : <code>___</code>;<br>}</code>",
    draganddropquestion: "Drag and drop the correct expression for when parameter c is not provided.",
    options: ["<code>0</code>", "<code>undefined</code>", "<code>a + b</code>", "<code>a * b</code>"],
    correct: [3]
  }
];
