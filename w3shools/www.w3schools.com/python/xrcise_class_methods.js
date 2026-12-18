qobjects = [
  {
    draganddroptext: "<code>___ Person:</code><br><code>&nbsp;&nbsp;___ ___(self, name, age):</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;self.name = name</code><br><code>&nbsp;&nbsp;&nbsp;&nbsp;self.age = age</code><br>&nbsp;&nbsp;def ___(self):</code><br>&nbsp;&nbsp;&nbsp;&nbsp;return f'{___.___}({self.___})</code><br><code>p1 = Person('John', 36)</code><br><code>print(p1)</code>",
    draganddropquestion: "Insert the missing parts to make the code return: John(36):",
    options: [
      "<code>__init__</code>",
      "<code>__str__</code>",
      "<code>name</code>",
      "<code>self</code>",
      "<code>age</code>",
      "<code>def</code>",
      "<code>class</code>",
      "<code>post</code>"
    ],
    correct: [6, 5, 0, 1, 3, 2, 4]
  },
  {
    question: "What is the first parameter that all class methods must have?",
    options: [
      "<code>this</code>",
      "<code>self</code>",
      "<code>me</code>"
    ],
    correct: 1
  },
  {
    question: "What will be the result of the following code:<br><code class='codeblock'>class Calculator:<br>&nbsp; def add(self, a, b):<br>&nbsp;&nbsp;&nbsp; return a + b<br><br>calc = Calculator()<br>print(calc.add(5, 3))</code>",
    options: [
      "5",
      "3",
      "8",
      "53"
    ],
    correct: 2
  },
  {
    question: "When the class object is represented as a string, there is a method that controls what should be returned, which one?",
    options: [
      "<code>__init__()</code>",
      "<code>__str__()</code>",      
      "<code>__return__()</code>"
    ],
    correct: 1
  },
  {
    question: "What is the purpose of the <code>__str__()</code> method?",
    options: [
      "To convert a number to a string",
      "To control what is returned when the object is printed",
      "To create a new string property"
    ],
    correct: 1
  }
]
