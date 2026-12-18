qobjects = [
  {
    question: "Where should shared feature state typically live in Angular?",
    options: [
      "Inside component local variables",
      "In a service (a store) using signals",
      "As global window properties"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>class CounterStore {\n  count = signal(0);\n  inc() { this.count.___(n => n + 1); }\n}</code>",
    draganddropquestion: "Which method updates a signal based on its previous value?",
    options: [
      "set",
      "update",
      "next"
    ],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_state_management1.htm"
  }
]
