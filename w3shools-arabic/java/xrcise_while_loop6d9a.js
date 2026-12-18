qobjects = [
  {
    draganddroptext: "<code>int i = 0;<br>___ (i < 3) {<br>&nbsp;&nbsp;System.out.println(i);<br>&nbsp;&nbsp;i++;<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword to start the loop.",
    options: ["while", "for", "if", "switch"],
    correct: [0]
  },
  {
    draganddroptext: "<code>int i = 0;<br>while (i ___ 3) {<br>&nbsp;&nbsp;System.out.println(i);<br>&nbsp;&nbsp;i++;<br>}</code>",
    draganddropquestion: "Drag and drop the correct comparison operator to make the loop run 4 times (from 0 to 3).",
    options: ["<", "<=", ">", ">="],
    correct: [1]
  },
  {
    question: "How many times will the following loop execute?<br><code class='codeblock'>int i = 0;<br>while (i < 4) {<br>&nbsp;&nbsp;i++;<br>}</code>",
    options: [
      "3", 
      "4",
      "5"
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_while_loop1.htm"
  },
  {
    question: "What will happen if you run the following code?<br><code class='codeblock'>int i = 1;<br>while (i == 1) {<br>&nbsp;&nbsp;System.out.println(&quot;Oops&quot;);<br>}</code>",
    options: [
      "Oops is printed 1 time", 
      "Oops is printed 2 times",
      "An infinite loop"
    ],
    correct: 2
  }
]