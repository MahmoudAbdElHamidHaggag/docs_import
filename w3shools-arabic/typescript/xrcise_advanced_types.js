qobjects = [
  {
    draganddroptext: "<code>type BinaryTree<T> = {<br>&nbsp;&nbsp;value: T;<br>&nbsp;&nbsp;left?: <code>___</code>;<br>&nbsp;&nbsp;right?: BinaryTree<T>;<br>};</code>",
    draganddropquestion: "Drag and drop the correct type for the left property of a recursive BinaryTree type.",
    options: ["<code>T</code>", "<code>any</code>", "<code>BinaryTree&lt;T&gt;</code>", "<code>unknown</code>"],
    correct: [2]
  },
  {
    fillintheblanks: "exercise_advanced_types1.htm"
  },
  {
    question: "Which advanced type feature helps to make deep readonly versions of types?",
    options: [
      "Recursive conditional types",
      "Type predicates",
      "Discriminated unions",
      "Intersection types"
    ],
    correct: 0
  }
];
