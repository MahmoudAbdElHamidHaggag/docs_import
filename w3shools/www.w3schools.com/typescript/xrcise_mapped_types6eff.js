qobjects = [
  {
    draganddroptext: "<code>type Readonly<T> = {<br>&nbsp;&nbsp;<code>___</code> [P in keyof T]: T[P];<br>};</code>",
    draganddropquestion: "Drag and drop the correct modifier to make all properties read-only.",
    options: ["<code>const</code>", "<code>readonly</code>", "<code>immutable</code>", "<code>static</code>"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_mapped_types1.htm"
  },
  {
    question: "Which of the following is a built-in mapped type in TypeScript?",
    options: [
      "<code>Partial&lt;T&gt;</code>",
      "<code>Transform&lt;T&gt;</code>",
      "<code>Modify&lt;T&gt;</code>",
      "<code>Convert&lt;T&gt;</code>"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>type Optional<T> = {<br>&nbsp;&nbsp;[P in keyof T]<code>___</code>: T[P];<br>};</code>",
    draganddropquestion: "Drag and drop the correct modifier to make all properties optional.",
    options: ["<code>optional</code>", "<code>*</code>", "<code>~</code>", "<code>?</code>"],
    correct: [3]
  }
];
