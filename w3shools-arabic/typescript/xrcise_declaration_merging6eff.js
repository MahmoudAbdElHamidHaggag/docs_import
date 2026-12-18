qobjects = [
  {
    draganddroptext: "<code>// First declaration<br>interface User {<br>&nbsp;&nbsp;name: string;<br>}<br><br>// Merged declaration<br><code>___</code> User {<br>&nbsp;&nbsp;age: number;<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword that allows merging with the existing User interface.",
    options: ["<code>interface</code>", "<code>type</code>", "<code>class</code>", "<code>namespace</code>"],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_declaration_merging1.htm"
  },
  {
    question: "Which of the following can be merged in TypeScript?",
    options: [
      "Interfaces with types",
      "Types with types",
      "Classes with interfaces",
      "Interfaces with interfaces"
    ],
    correct: 3
  }
];
