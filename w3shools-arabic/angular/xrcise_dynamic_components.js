qobjects = [
  {
    question: "Which API creates a component dynamically at runtime?",
    options: [
      "bootstrapApplication()",
      "provideRouter()",
      "createComponent()"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>&lt;ng-container *ngComponentOutlet=\"ActionButton; inputs: { label: 'Go' }; outputs: { clicked: ___ }\"&gt;<br>&lt;/ng-container&gt;</code>",
    draganddropquestion: "Fill in the handler name to receive the output event:",
    options: [
      "click",
      "onClick",
      "emit"
    ],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_dynamic_components1.htm"
  }
]
