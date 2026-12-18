qobjects = [
  {
    question: "What is the value of <code class='w3-codespan'>oldValue</code>?<br><code class='codeblock'>sharedArray[0] = 5;<br>let oldValue = Atomics.add(sharedArray, 0, 3);</code>",
    options: [
      "<code>8</code>",
      "<code>3</code>",
      "<code>5</code>",
      "<code>true</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_atomics1.htm"
  },
  {
    question: "To share data between workers with Atomics, which kind of buffer do you need?",
    options: [
      "<code>ArrayBuffer</code>",
      "<code>SharedArrayBuffer</code>",
      "<code>DataView</code>"
    ],
    correct: 1
  }
]
