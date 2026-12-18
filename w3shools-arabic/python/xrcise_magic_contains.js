qobjects = [
  {
    question: "Which operator does <code>__contains__()</code> control?",
    options: [
      "<code>in</code>",
      "<code>==</code>",
      "<code>+</code>"
    ],
    correct: 0
  },
  {
    question: "What must <code>__contains__()</code> return?",
    options: [
      "A list",
      "A number",
      "A boolean (True or False)"
    ],
    correct: 2
  },
  {
    question: "What will this code print?<br><code class='codeblock'>class Company:<br>&nbsp; def __init__(self, employees):<br>&nbsp;&nbsp;&nbsp; self.employees = employees<br>&nbsp; def __contains__(self, name):<br>&nbsp;&nbsp;&nbsp; return name in self.employees<br><br>c1 = Company(['Emil', 'Tobias'])<br>print('Tobias' in c1)</code>",
    options: [
      "True",
      "False",
      "Error"
    ],
    correct: 0
  }
]
