qobjects = [
  {
    question: "What does <code>__call__()</code> let you do?",
    options: [
      "Call an object like a function, using <code>object()</code>",
      "Compare two objects",
      "Delete an object"
    ],
    correct: 0
  },
  {
    question: "What will this code print?<br><code class='codeblock'>class Counter:<br>&nbsp; def __init__(self):<br>&nbsp;&nbsp;&nbsp; self.count = 0<br>&nbsp; def __call__(self):<br>&nbsp;&nbsp;&nbsp; self.count += 1<br>&nbsp;&nbsp;&nbsp; return self.count<br><br>c = Counter()<br>print(c())<br>print(c())</code>",
    options: [
      "1<br>1",
      "1<br>2",
      "Error"
    ],
    correct: 1
  },
  {
    question: "Why is a callable object sometimes more useful than a plain function?",
    options: [
      "It runs faster than a function",
      "It can remember state between calls, a function can't do that on its own",
      "It cannot take any arguments"
    ],
    correct: 1
  }
]
