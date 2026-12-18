qobjects = [
  {
    question: "What is the main purpose of a decorator in Python?",
    options: [
      "To permanently modify a function's source code",
      "To automatically convert all return values to uppercase",
      "To wrap a function and extend/modify its behavior without changing its source",
      "To compile Python code to C for performance"
    ],
    correct: 2
  },
  {
    question: "What does <code>functools.wraps</code> do when used inside a decorator?",
    options: [
      "It preserves the original function's metadata (name, docstring, signature)",
      "It speeds up the wrapped function",
      "It prevents the decorator from running more than once",
      "It logs each call to the function automatically"
    ],
    correct: 0
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>def upper(f):<br>&nbsp;&nbsp;def w():<br>&nbsp;&nbsp;&nbsp;&nbsp;return f().upper()<br>&nbsp;&nbsp;return w<br><br>def exclaim(f):<br>&nbsp;&nbsp;def w():<br>&nbsp;&nbsp;&nbsp;&nbsp;return f() + \"!\"<br>&nbsp;&nbsp;return w<br><br>@upper<br>@exclaim<br>def say():<br>&nbsp;&nbsp;return \"hi\"<br><br>print(say())</code>",
    options: [
      "hi!",
      "HI!",
      "HI",
      "Hi!"
    ],
    correct: 1
  }
]
