qobjects = [
  {
    draganddroptext: "<code>let user: <code>___</code> = {<br>&nbsp;&nbsp;name: \"John\",<br>&nbsp;&nbsp;age: 30<br>};</code>",
    draganddropquestion: "Drag and drop the correct type annotation for an object with name and age properties.",
    options: ["<code>object</code>", "<code>Object</code>", "<code>{ name: string; age: number }</code>", "<code>Record&lt;string, any&gt;</code>"],
    correct: [2]
  },
  {
    fillintheblanks: "exercise_object_types1.htm"
  },
  {
    question: "Which syntax correctly defines an object type with an optional property in TypeScript?",
    options: [
      "<code>{ name: string; email?: string; }</code>",
      "<code>{ name: string; email: string | undefined; }</code>",
      "<code>{ name: string; optional email: string; }</code>",
      "<code>{ name: string; email: optional string; }</code>"
    ],
    correct: 0
  }
];
