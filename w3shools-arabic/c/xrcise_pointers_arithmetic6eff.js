qobjects = [
  {
    question: "What will this code print?<br><code class='codeblock'>int myNumbers[4] = {25, 50, 75, 100};<br>int *p = myNumbers;<br>printf(\"%d\", *(p + 2));</code>",
    options: [
      "25",
      "50",
      "75",
      "100"
    ],
    correct: 2
  },
  {
    question: "An <code class='w3-codespan'>int</code> uses 4 bytes. If the <code class='w3-codespan'>int</code> pointer <code class='w3-codespan'>p</code> points to the address <code class='w3-codespan'>1000</code>, which address does <code class='w3-codespan'>p + 1</code> point to?",
    options: [
      "1000",
      "1001",
      "1004",
      "1008"
    ],
    correct: 2
  },
  {
    question: "What will this code print?<br><code class='codeblock'>int myNumbers[3] = {10, 20, 30};<br>int *p = myNumbers;<br>p++;<br>p++;<br>p--;<br>printf(\"%d\", *p);</code>",
    options: [
      "10",
      "20",
      "30",
      "40"
    ],
    correct: 1
  },
  {
    question: "What is the value of <code class='w3-codespan'>end - start</code>?<br><code class='codeblock'>int myNumbers[5] = {10, 20, 30, 40, 50};<br>int *start = &amp;myNumbers[1];<br>int *end = &amp;myNumbers[4];</code>",
    options: [
      "1",
      "3",
      "4",
      "12"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_pointers_arithmetic1.htm"
  }
]
