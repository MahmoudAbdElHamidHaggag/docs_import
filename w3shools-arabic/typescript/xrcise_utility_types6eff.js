qobjects = [
  {
    draganddroptext: "<code>type ReadOnly = <code>___</code>&lt;User&gt;;</code>",
    draganddropquestion: "Drag and drop the correct utility type to make all properties of User readonly.",
    options: ["<code>Readonly</code>", "<code>ReadOnly</code>", "<code>Required</code>", "<code>Partial</code>"],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_utility_types1.htm"
  },
  {
    question: "Which TypeScript utility type makes all properties of an interface optional?",
    options: [
      "<code>Partial&lt;T&gt;</code>",
      "<code>Optional&lt;T&gt;</code>",
      "<code>Required&lt;T&gt;</code>",
      "<code>Pick&lt;T, K&gt;</code>"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>interface User {<br>&nbsp;&nbsp;id: number;<br>&nbsp;&nbsp;name: string;<br>&nbsp;&nbsp;email: string;<br>}<br><br>type UserBasics = <code>___</code><User, 'id' | 'name'>;</code>",
    draganddropquestion: "Drag and drop the correct utility type to pick only specific properties.",
    options: ["<code>Extract</code>", "<code>Omit</code>", "<code>Exclude</code>", "<code>Pick</code>"],
    correct: [3]
  }
];
