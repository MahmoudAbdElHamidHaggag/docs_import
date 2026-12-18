qobjects = [
  {
    question: "What is an inner class in Python?",
    options: [
      "A class that inherits from another class",
      "A class defined inside another class",
      "A class with private properties"
    ],
    correct: 1
  },
  {
    question: "How do you create an object of an inner class from outside the outer class?",
    options: [
      "First create an outer class object, then use it to create the inner class object",
      "Directly create the inner class object",
      "Use the <code>inner</code> keyword"
    ],
    correct: 0
  },
  {
    question: "What will be the result of the following code:<br><code class='codeblock'>class Outer:<br>&nbsp; class Inner:<br>&nbsp;&nbsp;&nbsp; def display(self):<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; print(\"Hello\")<br><br>outer = Outer()<br>inner = outer.Inner()<br>inner.display()</code>",
    options: [
      "Error",
      "Hello",
      "None"
    ],
    correct: 1
  }
]
