qobjects = [
  {
    draganddroptext: "<code class='notranslate'>do {<br>&nbsp;&nbsp;cout &lt;&lt; \"Choose a level (1-5): \";<br>&nbsp;&nbsp;cin &gt;&gt; level;<br>} while (level &lt; 1 ___ level &gt; 5);</code>",
    draganddropquestion: "The loop should ask again when the number is too small or too big. Drag and drop the missing operator.",
    options: ["||", "&amp;&amp;", "!"],
    correct: [0]
  },
  {
    question: "The user types 8, and then 3. How many times is the question \"Choose a level (1-5):\" shown?<br><code class='codeblock notranslate'>do {<br>&nbsp;&nbsp;cout &lt;&lt; \"Choose a level (1-5): \";<br>&nbsp;&nbsp;cin &gt;&gt; level;<br>} while (level &lt; 1 || level &gt; 5);</code>",
    options: [
      "1",
      "2",
      "3"
    ],
    correct: 1
  },
  {
    question: "The user types the letter f. Why does the loop run?<br><code class='codeblock notranslate'>int number;<br>while (!(cin &gt;&gt; number)) {<br>&nbsp;&nbsp;cout &lt;&lt; \"Invalid input. Try again: \";<br>&nbsp;&nbsp;cin.clear();<br>&nbsp;&nbsp;cin.ignore(10000, '\\n');<br>}</code>",
    options: [
      "f is not a number, so <code class='w3-codespan notranslate'>cin &gt;&gt; number</code> fails",
      "<code class='w3-codespan notranslate'>number</code> is 0",
      "The loop always runs once"
    ],
    correct: 0
  },
  {
    question: "This loop should keep asking until the user types a name. But it stops when the name is empty, and keeps asking when a name is typed. What is wrong?<br><code class='codeblock notranslate'>do {<br>&nbsp;&nbsp;cout &lt;&lt; \"Enter your name: \";<br>&nbsp;&nbsp;getline(cin, name);<br>} while (!name.empty());</code>",
    options: [
      "Remove the <code class='w3-codespan notranslate'>!</code>, so the loop repeats while the name is empty",
      "Use <code class='w3-codespan notranslate'>cin &gt;&gt; name</code> instead of <code class='w3-codespan notranslate'>getline()</code>",
      "Nothing is wrong"
    ],
    correct: 0
  }
]
