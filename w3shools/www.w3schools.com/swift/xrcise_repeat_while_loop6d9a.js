qobjects = [
  {
    question: "Which loop guarantees the body runs at least once?",
    options: [
      "repeat { ... } while condition",
      "while condition { ... }",
      "for _ in 0..<0 { ... }"
    ],
    correct: 0
  },
  {
    draganddroptext: "var attempts = 0<br>repeat { attempts += 1 } while attempts ___ 3",
    draganddropquestion: "Drag the operator that makes this run exactly 3 times:",
    options: [
      "<",
      "<=",
      ">"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_repeat_while_loop1.htm"
  }
]