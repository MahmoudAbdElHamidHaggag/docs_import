qobjects = [
  {
    question: "Which command initializes a new executable Swift package?",
    options: [
      "swift package init --type executable",
      "swift init package",
      "swift new --exec"
    ],
    correct: 0
  },
  {
    draganddroptext: "dependencies: [ .package(url: \"https://github.com/apple/swift-argument-parser\", from: \"1.2.0\") ]\n.executableTarget(\n  name: \"hello-pkg\",\n  dependencies: [ .product(name: \"ArgumentParser\", package: ___) ]\n)",
    draganddropquestion: "Which package identifier do you reference when linking the dependency's product?",
    options: [
      "swift-argument-parser",
      "ArgumentParser",
      "hello-pkg"
    ],
    correct: [0]
  },
  {
    fillintheblanks: "exercise_packages_spm1.htm"
  }
]
