qobjects = [
  {
    question: "How do you access a property of an object?",
    options: [
      "Using parentheses: object(property)",
      "Using brackets: object[property]",
      "Using dot notation: object.property"
    ],
    correct: 2
  },
  {
    question: "What will be the result of the following code:<br><code class='codeblock'>class Person:<br>&nbsp; lastname = \"Jackson\"<br><br>&nbsp; def __init__(self, name):<br>&nbsp;&nbsp;&nbsp; self.name = name<br><br>p1 = Person(\"Emil\")<br>p2 = Person(\"Tobias\")<br>Person.lastname = \"Hansen\"<br>print(p1.lastname)</code>",
    options: [
      "Hansen",
      "Jackson",
      "Error"
    ],
    correct: 0
  },
  {
    question: "Which keyword is used to delete a property from an object?",
    options: [
      "<code>remove</code>",
      "<code>delete</code>",
      "<code>del</code>"
    ],
    correct: 2
  }
]
