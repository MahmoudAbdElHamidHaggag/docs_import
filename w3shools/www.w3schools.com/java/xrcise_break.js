qobjects = [
  {
    draganddroptext: "<code>for (int i = 0; i < 5; i++) {<br>&nbsp;&nbsp;if (i == 3) {<br>&nbsp;&nbsp;&nbsp;&nbsp;___;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;System.out.println(i);<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword to stop the loop when <code class='w3-codespan'>i</code> is 3.",
    options: ["continue", "break", "stop", "exit", "skip"],
    correct: [1]
  },
  {
    draganddroptext: "<code>for (int i = 0; i < 5; i++) {<br>&nbsp;&nbsp;if (i == 2) {<br>&nbsp;&nbsp;&nbsp;&nbsp;___;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;System.out.println(i);<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword to skip printing the number 2.",
    options: ["continue", "break", "skip", "exit", "stop"],
    correct: [0]
  },
  {
    draganddroptext: "<code>for (int i = 0; i < 6; i++) {<br>&nbsp;&nbsp;if (i == 2) {<br>&nbsp;&nbsp;&nbsp;&nbsp;___;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;if (i == 4) {<br>&nbsp;&nbsp;&nbsp;&nbsp;___;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;System.out.println(i);<br>}</code>",
    draganddropquestion: "Drag and drop the correct keywords to skip printing 2 and stop the loop at 4.",
    options: ["continue", "break", "stop", "exit", "skip"],
    correct: [0, 1]
  },
  {
    question: "True or False:<br>The <code class='w3-codespan'>break</code> statement can only be used within switch statements.",
    options: [
      "True", 
      "False",
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_while_loop5.htm"
  },
  {
    fillintheblanks: "exercise_while_loop6.htm"
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>for (int i = 0; i < 6; i++) {<br>&nbsp;&nbsp;if (i == 4) {<br>&nbsp;&nbsp;&nbsp;&nbsp;continue;<br>&nbsp;&nbsp;}<br>&nbsp;&nbsp;System.out.println(i);<br>}</code>",
    options: [
      "0<br>1<br>2<br>3<br>5",
      "0<br>1<br>2<br>3<br>4<br>5",
      "0<br>1<br>2<br>4<br>5",
    ],
    correct: 0
  }
]
