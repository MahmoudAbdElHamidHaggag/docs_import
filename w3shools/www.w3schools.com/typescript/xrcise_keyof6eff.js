qobjects = [
  {
    draganddroptext: "<code>interface User {<br>&nbsp;&nbsp;name: string;<br>&nbsp;&nbsp;age: number;<br>&nbsp;&nbsp;email: string;<br>}<br><br>type UserKeys = <code>___</code> User;</code>",
    draganddropquestion: "Drag and drop the correct keyword to get the union of property names from User.",
    options: ["<code>typeof</code>", "<code>keyof</code>", "<code>keys</code>", "<code>properties</code>"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_keyof1.htm"
  },
  {
    question: "What is the type of 'K' in the following generic function?:<br><code>function getProperty&lt;T, K extends keyof T&gt;(obj: T, key: K)</code>",
    options: [
      "A union of literal types representing the keys of T",
      "The entire object type T",
      "Any string type",
      "A specific property type from T"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>function prop&lt;T, K extends keyof T&gt;(obj: T, key: K): <code>___</code> {<br>&nbsp;&nbsp;return obj[key];<br>}</code>",
    draganddropquestion: "Drag and drop the correct return type for this function.",
    options: ["<code>K</code>", "<code>T</code>", "<code>any</code>", "<code>T[K]</code>" ],
    correct: [3]
  }
];
