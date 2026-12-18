qobjects = [
  {
    question: "What does '<code>as</code>' do in <code>*ngIf</code> / <code>@if</code> aliasing?",
    options: [
      "Renames the component",
      "Creates a local alias for the value",
      "Imports a module"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>&lt;div @if (user as u)&gt;Hello, {{ ___.name }}&lt;/div&gt;</code>",
    draganddropquestion: "Which drag and drop the corrrect alias in this example?",
    options: [
      "<code>u</code>",
      "<code>user</code>",
      "<code>name</code>"
    ],
    correct: [0]
  }
]
