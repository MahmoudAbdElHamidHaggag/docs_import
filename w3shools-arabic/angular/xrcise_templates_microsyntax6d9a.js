qobjects = [
  {
    question: "Which directive uses the micro-syntax (asterisk form) to render lists?",
    options: [
      "<code>rndList</code>",
      "<code>*ngFor</code>",
      "<code>microList</code>"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>&lt;li *ngFor=\"let item of items; ___\"&gt;{{ item.name }}&lt;/li&gt;</code>",
    draganddropquestion: "Fill the micro-syntax to create an index variable:",
    options: [
      "<code>index as i</code>",
      "<code>track item.id</code>",
      "<code>as index</code>"
    ],
    correct: [0]
  }
]
