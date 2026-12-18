qobjects = [
  {
    draganddroptext: "<code>function isNumber(value: unknown): value is <code>___</code> {</code>",
    draganddropquestion: "Drag and drop the correct type for creating a number type guard.",
    options: ["<code>string</code>", "<code>number</code>", "<code>boolean</code>", "<code>object</code>"],
    correct: [1]
  },
  {
    question: "Which TypeScript operator is used to check if a property exists on an object as a type guard?",
    options: [
      "<code>typeof</code>",
      "<code>instanceof</code>",
      "<code>is</code>",
      "<code>in</code>"
    ],
    correct: 3
  },
  {
    question: "What does a user-defined type guard function use to tell TypeScript about the type?",
    options: [
      "Type assertion",
      "Type predicate",
      "Type casting",
      "Type annotation"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>if (<code>___</code> value === \"string\") {</code>",
    draganddropquestion: "Drag and drop the correct operator to perform a type check.",
    options: ["<code>is</code>", "<code>typeof</code>", "<code>instanceof</code>", "<code>as</code>"],
    correct: [1]
  }
];