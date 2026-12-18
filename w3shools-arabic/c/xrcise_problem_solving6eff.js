qobjects = [
  {
    draganddroptext: "1. ___ the problem<br>2. ___ the solution<br>3. ___ the code<br>4. ___ the code",
    draganddropquestion: "Drag and drop the four steps of problem solving into the right order.",
    options: ["Test", "Plan", "Understand", "Write"],
    correct: [2,1,3,0]
  },
  {
    question: "Solve it by hand first: how many vowels (a, e, i, o, u) are in the word \"banana\"?",
    options: [
      "2",
      "3",
      "6"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code class='notranslate'>if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {<br>&nbsp;&nbsp;points___;<br>}</code>",
    draganddropquestion: "In a word game, you get 1 point for each vowel. Drag and drop the missing part to add 1 to <code class='w3-codespan notranslate'>points</code>.",
    options: ["--", "++", "= 0"],
    correct: [1]
  },
  {
    question: "Oops! The word game says that <code class='w3-codespan notranslate'>'A'</code> is not a vowel. Why?<br><code class='codeblock notranslate'>char c = 'A';<br>if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') {<br>&nbsp;&nbsp;printf(\"Vowel\");<br>} else {<br>&nbsp;&nbsp;printf(\"Not a vowel\");<br>}</code>",
    options: [
      "The code only checks for lowercase vowels",
      "<code class='w3-codespan notranslate'>'A'</code> is not a letter",
      "<code class='w3-codespan notranslate'>printf()</code> cannot print uppercase letters"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>char c = ___('A');</code>",
    draganddropquestion: "Fix the word game! Drag and drop the function that turns <code class='w3-codespan notranslate'>'A'</code> into <code class='w3-codespan notranslate'>'a'</code>.",
    options: ["strlen", "tolower", "printf"],
    correct: [1]
  }
]
