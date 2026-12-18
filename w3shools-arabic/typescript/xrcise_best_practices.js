qobjects = [
  {
    draganddroptext: "<code>// Instead of:<br>function getUserData(userId: any) { /* ... */ }<br><br>// Do this:<br>function getUserData(<code>___</code>: number) { /* ... */ }</code>",
    draganddropquestion: "Drag and drop the correct parameter name following TypeScript naming conventions.",
    options: ["<code>user_id</code>", "<code>userId</code>", "<code>UserID</code>", "<code>ID</code>"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_best_practices1.htm"
  },
  {
    question: "Which TypeScript compiler option ensures all code paths return a value in a function?",
    options: [
      "<code>strictFunctionTypes</code>",
      "<code>noReturnAny</code>",
      "<code>alwaysReturnCheck</code>",
      "<code>noImplicitReturns</code>",
    ],
    correct: 3
  },
  {
    draganddroptext: "<code>// Instead of:<br>type User = { name: string, age: number };<br><br>// Better practice:<br><code>___</code> User {<br>  name: string;<br>  age: number;<br>}</code>",
    draganddropquestion: "Drag and drop the better TypeScript construct for defining object types.",
    options: ["<code>interface</code>", "<code>class</code>", "<code>struct</code>", "<code>record</code>"],
    correct: [0]
  }
];
