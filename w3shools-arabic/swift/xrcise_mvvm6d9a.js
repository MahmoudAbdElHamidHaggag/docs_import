qobjects = [
  {
    question: "Which property wrapper creates a view model as a source of truth?",
    options: [
      "@StateObject",
      "@ObservedObject",
      "@EnvironmentObject"
    ],
    correct: 0
  },
  {
    draganddroptext: "struct View { @___ private var vm = TodoViewModel() }",
    draganddropquestion: "Fill in the wrapper used to own the view model instance:",
    options: [
      "StateObject",
      "ObservedObject",
      "EnvironmentObject"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_mvvm1.htm"
  }
]
