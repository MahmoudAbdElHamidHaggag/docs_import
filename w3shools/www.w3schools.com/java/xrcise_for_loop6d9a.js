qobjects = [
  {
    draganddroptext: "<code>___ (int i = 0; i < 5; ___) {<br>&nbsp;&nbsp;System.out.println(i);<br>}</code>",
    draganddropquestion: "Fill in the blanks to start a for loop.",
    options: ["do", "while", "for", "loop", "i++", "i"],
    correct: [2, 4]
  },  
  {
    draganddroptext: "<code>for (int i = 0; ___; i++) {<br>&nbsp;&nbsp;System.out.println(i);<br>}</code>",
    draganddropquestion: "Drag and drop the correct condition to stop the loop when <code class='w3-codespan'>i</code> is no longer less than 5.",
    options: ["i < 5", "i > 5", "i == 5", "i++"],
    correct: [0]
  },  
  {
    question: "When you know exactly how many times you want to loop through a block of code, use a:",
    options: [
      "for loop",
      "while loop",
      "do-while loop",
      "boolean"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_while_loop3.htm"
  },
  {
    question: "Consider the following code:<br><code class='codeblock'>for (statement 1; statement 2; statement 3) {<br>&nbsp;&nbsp;  // code block to be executed<br>}</code><br><br>What happens in statement 1?",
    options: [
      "Statement 1 defines the condition for executing the code block", 
      "Statement 1 is executed (every time) after the code block has been executed",
      "Statement 1 is executed once before the loop starts",
      "An infinite loop"
    ],
    correct: 2
  },
  {
    question: "Consider the following code:<br><code class='codeblock'>for (statement 1; statement 2; statement 3) {<br>&nbsp;&nbsp;  // code block to be executed<br>}</code><br><br>What happens in statement 2?",
    options: [
      "Statement 2 defines the condition for executing the code block", 
      "Statement 2 is executed (every time) after the code block has been executed",
      "Statement 2 is executed once before the loop starts",
      "An infinite loop"
    ],
    correct: 0
  }

]