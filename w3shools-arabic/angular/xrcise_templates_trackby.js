qobjects = [
  {
    question: "What is the benefit of using trackBy with list rendering?",
    options: [
      "Improves rendering performance by tracking item identity",
      "Automatically sorts the list",
      "Prevents change detection"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>&lt;li *ngFor=\"let item of items; trackBy: ___\"&gt;{{ item.name }}&lt;/li&gt;</code>",
    draganddropquestion: "Fill in the trackBy function name:",
    options: [
      "<code>trackById</code>",
      "<code>item.id</code>",
      "<code>index</code>"
    ],
    correct: [0]
  }
]
