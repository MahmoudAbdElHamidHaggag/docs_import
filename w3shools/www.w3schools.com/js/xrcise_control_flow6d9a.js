qobjects = [
  {
    question: "By default, in which order does JavaScript execute statements?",
    options: [
      "From bottom to top",
      "From top to bottom",
      "In random order",
      "The shortest statements first"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code class='codeblock'>let text = \"\";<br>for (let i = 0; i &lt; 10; i++) {<br>&nbsp;&nbsp;if (i === 3) { ___; }<br>&nbsp;&nbsp;if (i === 7) { ___; }<br>&nbsp;&nbsp;text += i;<br>}</code>",
    draganddropquestion: "Use jump statements: skip the number 3, and end the loop when <code class='w3-codespan'>i</code> is 7.",
    options: [
      "<code>return</code>",
      "<code>break</code>",
      "<code>stop</code>",
      "<code>continue</code>",
      "<code>skip</code>",
      "<code>exit</code>"
    ],
    correct: [3, 1]
  },
  {
    question: "JavaScript is single-threaded. What does this mean?",
    options: [
      "It can only run one function on each page",
      "It can only store one variable at a time",
      "It can only do one thing at a time"
    ],
    correct: 2
  }
]
