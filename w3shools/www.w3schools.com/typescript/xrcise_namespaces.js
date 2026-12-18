qobjects = [
  {
    draganddroptext: "<code><code>___</code> Validation {<br>&nbsp;&nbsp;export interface StringValidator {<br>&nbsp;&nbsp;&nbsp;&nbsp;isValid(s: string): boolean;<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword to define a namespace in TypeScript.",
    options: ["<code>namespace</code>", "<code>module</code>", "<code>package</code>", "<code>library</code>"],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_namespaces1.htm"
  },
  {
    question: "How do you import a type from a namespace in TypeScript?",
    options: [
      "<code>import Namespace.Type</code>",
      "<code>import { Type } from Namespace</code>",
      "<code>import Type = Namespace.Type</code>",
      "<code>from Namespace import Type</code>"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>// Using a type from a namespace<br><code>___</code> EmailValidator = Validation.StringValidator;</code>",
    draganddropquestion: "Drag and drop the correct syntax for creating a type alias from a namespace member.",
    options: ["<code>type</code>", "<code>import type</code>", "<code>use</code>", "<code>typedef</code>"],
    correct: [1]
  }
];
