qobjects = [
  {
    question: "Structs in Swift are:",
    options: [
      "Value types (copied on assignment)",
      "Reference types (shared identity)",
      "Pointer-only wrappers"
    ],
    correct: 0
  },
  {
    draganddroptext: "struct User { var name: String }<br>var u1 = User(name: \"A\")<br>var u2 = u1<br>u2.name = \"B\" // u1.name is ___",
    draganddropquestion: "Fill in the value that shows copy semantics:",
    options: [
      "A",
      "B",
      "nil"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_structs1.htm"
  }
]
