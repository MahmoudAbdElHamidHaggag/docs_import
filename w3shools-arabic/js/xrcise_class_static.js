qobjects = [
  {
    question: "<code class='w3-codespan'>hello()</code> is a static method of the Car class, and <code class='w3-codespan'>myCar</code> is a Car object. Which line raises an error?<br><code class='codeblock'>class Car {<br>&nbsp;&nbsp;constructor(name) {<br>&nbsp;&nbsp;&nbsp;&nbsp;this.name = name;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;static hello() {<br>&nbsp;&nbsp;&nbsp;&nbsp;return \"Hello!!\";<br>&nbsp;&nbsp;}<br>}<br>const myCar = new Car(\"Ford\");</code>",
    options: [
      "<code>Car.hello();</code>",
      "<code>myCar.name;</code>",
      "<code>myCar.hello();</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_class_static1.htm"
  },
  {
    question: "You want to use the <code class='w3-codespan'>myCar</code> object inside this static method. Which line is correct?<br><code class='codeblock'>static hello(x) {<br>&nbsp;&nbsp;return \"Hello \" + x.name;<br>}</code>",
    options: [
      "<code>myCar.hello();</code>",
      "<code>Car.hello(myCar);</code>",
      "<code>Car.hello();</code>"
    ],
    correct: 1
  }
]
