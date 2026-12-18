qobjects = [
  {
    draganddroptext: "<code>type IsString&lt;T&gt; = T <code>___</code> string ? true : false;</code>",
    draganddropquestion: "Drag and drop the correct conditional type operator in TypeScript.",
    options: ["<code>===</code>", "<code>instanceof</code>", "<code>extends</code>", "<code>implements</code>"],
    correct: [2]
  },
  {
    fillintheblanks: "exercise_conditional_types1.htm"
  },
  {
    draganddroptext: "<code>type Flatten&lt;T&gt; = T extends Array&lt;infer <code>___</code>&gt; ? U : T;</code>",
    draganddropquestion: "Drag and drop the correct type parameter for inferring the array element type.",
    options: ["<code>Item</code>", "<code>Element</code>", "<code>Value</code>", "<code>U</code>"],
    correct: [3]
  }
];
