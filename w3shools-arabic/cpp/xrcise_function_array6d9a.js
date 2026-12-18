qobjects = [
  {
    draganddroptext: "<code>void printFive(___) {<br>&nbsp;&nbsp;for (int i = 0; i &lt; 5; i++) {<br>&nbsp;&nbsp;&nbsp;&nbsp;cout &lt;&lt; arr[i] &lt;&lt; \"\\n\";<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Drag and drop the correct parameter so the function accepts an integer array with exactly 5 elements.",
    options: ["int arr{5}", "int arr", "int arr(5)", "int arr[5]"],
    correct: [3]
  },
  {
    question: "True or False:<br>When passing an array to a function, changes to the array in the function affect the original array.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "Which syntax correctly defines a function taking an integer array with 5 elements?",
    options: [
      "<code class='w3-codespan'>void myFunction(int numVar[5])</code>",
      "<code class='w3-codespan'>void myFunction(int numVar)</code>",
      "<code class='w3-codespan'>void myFunction(int numVar[])</code>",
      "<code class='w3-codespan'>void myFunction(int &numVar[5])</code>"
    ],
    correct: 0
  },
  {
    question: "What will the following code output?<br><code class='codeblock'>int myNumbers[3] = {1, 2, 3};<br>myFunction(myNumbers);</code> <br><br>if <code class='w3-codespan'>myFunction</code> prints each array element?",
    options: [
      "1\n2\n3",
      "1, 2, 3",
      "3 2 1",
      "Error"
    ],
    correct: 0
  }
]
