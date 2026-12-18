qobjects = [
  {
    draganddroptext: "<code>String greeting = ___;</code>",
    draganddropquestion: "Drag and drop the correct text to assign <code class='w3-codespan'>\"Hello World\"</code> to the variable <code class='w3-codespan'>greeting</code>.",
    options: ["Hello World", "\"Hello World\"", "greeting", "World"],
    correct: [1]
  },
  {
    draganddroptext: "<code>String txt = \"Hello\";<br>System.out.println(txt.___);</code>",
    draganddropquestion: "Drag and drop the correct method to get the length of the string <code class='w3-codespan'>txt</code>.",
    options: ["len", "getLen()", "length()", "count"],
    correct: [2]
  },  
  {
    draganddroptext: "<code>String txt = \"Hello World\";<br>System.out.println(txt.___(\"World\"));</code>",
    draganddropquestion: "Drag and drop the correct method to find the position of <code class='w3-codespan'>\"World\"</code> inside the string.",
    options: ["find", "indexOf", "contains", "get"],
    correct: [1]
  },  
  {
    question: "Strings in Java are used to:",
    options: [
      "Store integers",      
      "Store a single character",
      "Store text",
      "Store strict integers"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_strings1.htm"
  },
  {
    fillintheblanks: "exercise_strings2.htm"
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>String name = &quot;John Doe&quot;;</code><br><code class='codeblock'>System.out.println(name);</code>",
    options: [
      "John Doe",      
      "name"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_strings6.htm"
  }
]