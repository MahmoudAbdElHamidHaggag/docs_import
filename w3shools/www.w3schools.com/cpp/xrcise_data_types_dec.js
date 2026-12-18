qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>double price = 9.0;<br>cout &lt;&lt; price;</code>",
    options: [
      "9",
      "9.0",
      "9.00"
    ],
    correct: 0
  },
  {
    question: "A shop shows all prices with 2 decimals. What does this code print?<br><code class='codeblock notranslate'>double price = 9.5;<br>cout &lt;&lt; fixed &lt;&lt; setprecision(2) &lt;&lt; price;</code>",
    options: [
      "9.5",
      "9.50",
      "9.500"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code class='notranslate'>double price = 5;<br>cout &lt;&lt; fixed &lt;&lt; ___(2) &lt;&lt; price;</code>",
    draganddropquestion: "Drag and drop the missing function, so the price is printed as 5.00.",
    options: ["setprecision", "setw", "round"],
    correct: [0]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>double myNum = 3.14159;<br>cout &lt;&lt; fixed &lt;&lt; setprecision(3) &lt;&lt; myNum;</code>",
    options: [
      "3.141",
      "3.142",
      "3.14"
    ],
    correct: 1
  },
  {
    question: "The price is 5. Which line prints <code class='w3-codespan notranslate'>5.00</code>?",
    options: [
      "<code class='w3-codespan notranslate'>cout &lt;&lt; fixed &lt;&lt; setprecision(2) &lt;&lt; price;</code>",
      "<code class='w3-codespan notranslate'>cout &lt;&lt; setprecision(2) &lt;&lt; price;</code>",
      "<code class='w3-codespan notranslate'>cout &lt;&lt; price;</code>"
    ],
    correct: 0
  }
]
