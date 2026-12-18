qobjects = [
  {
    draganddroptext: "<code>string name;<br>___ &gt;&gt; name;</code>",
    draganddropquestion: "Drag and drop the correct input object to store a single word in <code class='w3-codespan'>name</code>.",
    options: ["input", "cin", "cout", "getline", "read"],
    correct: [1]
  },
  {
    draganddroptext: "<code>string fullName;<br>___(___, fullName);</code>",
    draganddropquestion: "Drag and drop the correct function and input object to read a full line of text into <code class='w3-codespan'>fullName</code>.",
    options: ["getline", "cin", "cout", "readline"],
    correct: [0, 1]
  },
  {
    question: "True or False:<br>The <code class='w3-codespan'>cin</code> function can only store a single word.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_strings6.htm"
  },
  {
    question: "Which of these is the correct way to read a full line of user input?",
    options: [
      "<code class='codeblock'>getline(cin, myString);</code>",
      "<code class='codeblock'>cin.getline(myString);</code>",
      "<code class='codeblock'>cin.get(myString);</code>",
      "<code class='codeblock'>get(cin, myString);</code>"
    ],
    correct: 0
  }
]
