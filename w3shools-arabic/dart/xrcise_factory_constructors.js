qobjects = [
  {
    question: "Which keyword makes a constructor a factory constructor?",
    options: [
      "<code>static</code>",
      "<code>new</code>",
      "<code>const</code>",
      "<code>factory</code>"
    ],
    correct: 3
  },
  {
    fillintheblanks: "exercise_factory_constructors1.htm"
  },
  {
    draganddroptext: "<code>factory Color(String name) {<br>&nbsp;&nbsp;___ _cache.putIfAbsent(name, () =&gt; Color._(name));<br>}</code>",
    draganddropquestion: "Complete the code so the factory gives back the object.",
    options: [
      "return",
      "this",
      "new",
      "yield"
    ],
    correct: [
      0
    ]
  },
  {
    question: "What can a factory constructor do that a normal constructor cannot?",
    options: [
      "Take parameters",
      "Return an object that already exists",
      "Set fields with <code>this.x</code>",
      "Have a name"
    ],
    correct: 1
  }
];
