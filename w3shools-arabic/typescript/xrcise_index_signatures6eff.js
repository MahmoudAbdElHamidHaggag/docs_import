qobjects = [
  {
    draganddroptext: "<code>interface Dictionary {<br>&nbsp;&nbsp;<code>___</code>: string;<br>}</code>",
    draganddropquestion: "Drag and drop the correct index signature syntax for a string dictionary.",
    options: ["<code>[index]</code>", "<code>[key: string]</code>", "<code>{key: string}</code>", "<code>key => string</code>"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_index_signatures1.htm"
  },
  {
    question: "Which statement about TypeScript index signatures is true?",
    options: [
      "Index signatures allow for dynamic property access with type checking",
      "Index signatures can only use number type as the index",
      "Index signatures create fixed-size collections",
      "Index signatures require all properties to be explicitly defined"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>interface NumberDictionary {<br>&nbsp;&nbsp;[index: string]: number;<br>&nbsp;&nbsp;length: <code>___</code>;<br>}</code>",
    draganddropquestion: "Drag and drop the correct type for the property to match the index signature.",
    options: ["<code>number</code>", "<code>string</code>", "<code>any</code>", "<code>unknown</code>"],
    correct: [0]
  }
];
