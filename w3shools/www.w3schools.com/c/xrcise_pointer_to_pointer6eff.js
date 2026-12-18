qobjects = [
  {
    question: "What does a pointer to pointer store?",
    options: [
      "The value of a variable",
      "The memory address of another pointer",
      "Two values",
      "The size of a pointer"
    ],
    correct: 1
  },
  {
    question: "What will this code print?<br><code class='codeblock'>int myNum = 10;<br>int *ptr = &amp;myNum;<br>int **pptr = &amp;ptr;<br>printf(\"%d\", **pptr);</code>",
    options: [
      "10",
      "The memory address of myNum",
      "The memory address of ptr",
      "An error"
    ],
    correct: 0
  },
  {
    question: "Look at this code:<br><code class='codeblock'>int myNum = 10;<br>int *ptr = &amp;myNum;<br>int **pptr = &amp;ptr;</code><br>Which expression gives the memory address of <code class='w3-codespan'>myNum</code>?",
    options: [
      "<code class='w3-codespan'>pptr</code>",
      "<code class='w3-codespan'>*pptr</code>",
      "<code class='w3-codespan'>**pptr</code>",
      "<code class='w3-codespan'>&amp;pptr</code>"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_pointer_to_pointer1.htm"
  }
]
