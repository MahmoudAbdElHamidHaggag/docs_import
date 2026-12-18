qobjects = [
  {
    draganddroptext: "<code>int* ptr = ___ int;</code>",
    draganddropquestion: "Drag and drop the correct keyword to allocate memory for an integer.",
    options: ["new", "malloc", "alloc", "create", "pointer"],
    correct: [0]
  },
  {
    question: "Given:<br><code class='codeblock'>int* ptr = new int;<br>*ptr = 50;<br>cout &lt;&lt; *ptr;</code><br>What is the output?",
    options: [
      "ptr",
      "50",
      "An address",
      "Error"
    ],
    correct: 1
  },
  {
    draganddroptext: "The keyword used to free memory that was allocated with <code class='w3-codespan'>new</code> is ___ .",
    draganddropquestion: "Drag and drop the correct keyword.",
    options: ["free", "remove", "clear", "delete"],
    correct: [3]
  },
  {
    question: "True or False:<br>If you forget to <code class='w3-codespan'>delete</code> memory allocated with <code class='w3-codespan'>new</code>, it can cause a memory leak.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    question: "What does the following code do?<br><code class='codeblock'>int* ptr = new int;<br>*ptr = 42;<br>delete ptr;</code>",
    options: [
      "Allocates memory for an integer, stores 42, and frees the memory",
      "Allocates memory for an integer and keeps it forever",
      "Creates an integer variable without using memory",
      "Deletes the integer variable before storing anything"
    ],
    correct: 0
  }
]
