qobjects = [
  {
    draganddroptext: "<code>___ Car {<br>&nbsp;&nbsp;___(name) {<br>&nbsp;&nbsp;&nbsp;&nbsp;this.brand = ___;<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Complete the class definition:",
    options: [
      "<code>class</code>",
      "<code>constructor</code>",
      "<code>name</code>"
    ],
    correct: [0, 1, 2]
  },
  {
    question: "What is the correct way to create an object from a class?",
    options: [
      "<code>const mycar = Car('Ford')</code>",
      "<code>const mycar = new Car('Ford')</code>",
      "<code>const mycar = Car.create('Ford')</code>"
    ],
    correct: 1
  },
  {
    question: "What keyword is used to inherit from another class?",
    options: [
      "<code>inherit</code>",
      "<code>extends</code>",
      "<code>implements</code>"
    ],
    correct: 1
  },
  {
    question: "What must be called in a child class constructor to access parent properties?",
    options: [
      "<code>parent()</code>",
      "<code>super()</code>",
      "<code>this.parent()</code>"
    ],
    correct: 1
  }
]
