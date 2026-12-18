qobjects = [
  {
    question: "What does a template reference variable (e.g., #input) give you?",
    options: [
      "A global variable accessible from any component",
      "A way to import a service",
      "A reference to a DOM element or directive instance"
    ],
    correct: 2
  },
  {
    draganddroptext: "<code>&lt;input #nameInput&gt;&lt;button (click)=\"read(nameInput.___)\"&gt;Read&lt;/button&gt;</code>",
    draganddropquestion: "Fill in the property to read the field's current value:",
    options: [
      "<code>textContent</code>",
      "<code>value</code>",
      "<code>innerHTML</code>"
    ],
    correct: [1]
  }
]
