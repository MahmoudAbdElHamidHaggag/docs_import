qobjects = [
  {
    question: "How do you bind to a statement (call a method) from a template?",
    options: [
      "<code>(event)=\"handler()\"</code>",
      "<code>[event]=\"handler()\"</code>",
      "<code>{{ handler() }}</code>"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>&lt;button (click)=\"increment(___)\"&gt;&lt;/button&gt;</code>",
    draganddropquestion: "Pass the current value as an argument:",
    options: [
      "<code>$event</code>",
      "<code>event</code>",
      "<code>this</code>"
    ],
    correct: [0]
  }
]
