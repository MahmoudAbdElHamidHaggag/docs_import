qobjects = [
  {
    question: "Which operator does <code>__lt__()</code> control?",
    options: [
      "<code>==</code>",
      "<code>&lt;</code>",
      "<code>+</code>"
    ],
    correct: 1
  },
  {
    question: "Besides the <code>&lt;</code> operator, what else can use <code>__lt__()</code>?",
    options: [
      "<code>print()</code>",
      "<code>sorted()</code>",
      "<code>len()</code>"
    ],
    correct: 1
  },
  {
    question: "What will this code print?<br><code class='codeblock'>class Person:<br>&nbsp; def __init__(self, age):<br>&nbsp;&nbsp;&nbsp; self.age = age<br>&nbsp; def __lt__(self, other):<br>&nbsp;&nbsp;&nbsp; return self.age &lt; other.age<br><br>p1 = Person(22)<br>p2 = Person(19)<br>print(p1 &lt; p2)</code>",
    options: [
      "True",
      "False",
      "Error"
    ],
    correct: 1
  }
]
