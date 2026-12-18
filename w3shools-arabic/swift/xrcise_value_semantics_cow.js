qobjects = [
  {
    question: "Swift arrays use Copy-on-Write (COW). What does that mean?",
    options: [
      "A copy happens when a shared buffer is mutated",
      "A copy happens immediately on assignment",
      "No copying ever occurs"
    ],
    correct: 0
  },
  {
    draganddroptext: "var a = [1,2]<br>var b = a<br>b.append(3)<br>print(a) // prints ___",
    draganddropquestion: "Fill in the array printed by `a` after mutating `b`:",
    options: [
      "[1,2]",
      "[1,2,3]",
      "[]"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_value_semantics_cow1.htm"
  }
]
