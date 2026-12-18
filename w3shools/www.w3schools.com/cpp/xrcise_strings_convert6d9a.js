qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>string x = \"5\";<br>string y = \"3\";<br>cout &lt;&lt; x + y;</code>",
    options: [
      "8",
      "53",
      "An error"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code class='notranslate'>string x = \"5\";<br>int myNum = ___(x);</code>",
    draganddropquestion: "Drag and drop the function that converts the string to an <code class='w3-codespan notranslate'>int</code>.",
    options: ["stoi", "to_string", "stod"],
    correct: [0]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>int lives = 3;<br>string text = \"Lives: \" + to_string(lives);<br>cout &lt;&lt; text;</code>",
    options: [
      "Lives: 3",
      "Lives: lives",
      "An error"
    ],
    correct: 0
  },
  {
    question: "This code should print the price of 2 items, but it gives an error. What is wrong?<br><code class='codeblock notranslate'>string price = \"4.5\";<br>cout &lt;&lt; price * 2;</code>",
    options: [
      "You cannot calculate with a string. Convert it first: <code class='w3-codespan notranslate'>stod(price) * 2</code>",
      "<code class='w3-codespan notranslate'>2</code> should be written as <code class='w3-codespan notranslate'>\"2\"</code>",
      "Nothing is wrong"
    ],
    correct: 0
  }
]
