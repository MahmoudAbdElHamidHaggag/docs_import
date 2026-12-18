qobjects = [
  {
    question: "Which line uses the getter to get the car name?<br><code class='codeblock'>class Car {<br>&nbsp;&nbsp;constructor(brand) {<br>&nbsp;&nbsp;&nbsp;&nbsp;this._carname = brand;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;get carname() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return this._carname;<br>&nbsp;&nbsp;}<br>}<br>const myCar = new Car(\"Ford\");</code>",
    options: [
      "<code>myCar.carname()</code>",
      "<code>myCar.get.carname</code>",
      "<code>myCar.carname</code>",
      "<code>myCar.getCarname()</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_class_inheritance1.htm"
  },
  {
    question: "<code class='w3-codespan'>myCar</code> is a Car object. The Car class has a setter: <code class='w3-codespan'>set carname(x)</code>. Which line uses the setter to change the car name to \"Volvo\"?",
    options: [
      "<code>myCar.carname = \"Volvo\";</code>",
      "<code>myCar.carname(\"Volvo\");</code>",
      "<code>myCar.set(\"Volvo\");</code>"
    ],
    correct: 0
  },
  {
    question: "What happens when this code runs?<br><code class='codeblock'>const myCar = new Car(\"Ford\");<br><br>class Car {<br>&nbsp;&nbsp;constructor(brand) {<br>&nbsp;&nbsp;&nbsp;&nbsp;this.carname = brand;<br>&nbsp;&nbsp;}<br>}</code>",
    options: [
      "<code>myCar</code> is created with the car name \"Ford\"",
      "An error, because you must declare a class before you can use it",
      "<code>myCar</code> becomes <code>undefined</code>"
    ],
    correct: 1
  }
]
