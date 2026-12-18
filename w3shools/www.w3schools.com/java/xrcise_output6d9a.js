qobjects = [
  {
    draganddroptext: "<code>System.out.___(\"Hello World\");</code>",
    draganddropquestion: "Drag and drop the correct method to print <code class='w3-codespan'>Hello World</code> in Java.",
    options: ["prntl", "println", "echo", "printline"],
    correct: [1]
  },
  {
    draganddroptext: "<code>System.out.println(___);</code>",
    draganddropquestion: "Drag and drop the correct text so the code prints <code class='w3-codespan'>Hello Java</code>.",
    options: ["Hello Java", "\"Hello Java\"", "Hello", "Java"],
    correct: [1]
  },
    {
    draganddroptext: "<code>System.out.println(\"Hello\");<br>System.out.___(\"World\");</code>",
    draganddropquestion: "Drag and drop the correct method so that <code class='w3-codespan'>World</code> is printed on a new line.",
    options: ["printnew", "println", "echo", "printline"],
    correct: [1]
  },
  {
    question: "True or False:<br>Text inside println() must be wrapped inside double quotes.",
    options: [
      "True",      
      "False"
    ],
    correct: 0
  },
  {
    question: "The difference between println() and print() is that:",
    options: [
      "The println() method adds a line break after printing, while print() does not",      
      "The print() method adds a line break after printing, while println() does not"     
    ],
    correct: 0
  }
]
