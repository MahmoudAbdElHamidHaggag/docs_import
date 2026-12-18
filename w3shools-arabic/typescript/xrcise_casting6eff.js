qobjects = [
  {
    draganddroptext: "<code>let someValue: unknown = \"hello world\";<br>let strLength: number = (<code>___</code>).length;</code>",
    draganddropquestion: "Drag and drop the correct casting syntax to cast 'someValue' to a string.",
    options: ["<code><string>someValue</code>", "<code>someValue as string</code>", "<code>String(someValue)</code>", "<code>cast<string>(someValue)</code>"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_casting1.htm"
  },
  {
    question: "Which statement about TypeScript casting is correct?",
    options: [
      "Casting doesn't change the actual type at runtime, it just tells TypeScript to treat the value as a different type",
      "Casting permanently converts a value to another type",
      "Casting only works with primitive types like number and string",
      "Casting can only be done with the 'as' keyword"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>// Casting using the angle bracket syntax<br>const input = document.getElementById('input');<br>const value = <code>___</code>.value;</code>",
    draganddropquestion: "Drag and drop the correct casting expression for the input element to HTMLInputElement.",
    options: ["<code>&lt;HTMLInputElement&gt;input</code>", "<code>input as HTMLInputElement</code>", "<code>input.as&lt;HTMLInputElement&gt;</code>", "<code>HTMLInputElement(input)</code>"],
    correct: [0]
  }
];
