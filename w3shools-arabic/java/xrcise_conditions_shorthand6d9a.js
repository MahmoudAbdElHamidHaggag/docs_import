qobjects = [
  {
    draganddroptext: "<code>int score = 95;<br>String grade = (___) ? \"Pass\" : \"Fail\";<br>System.out.println(grade);</code>",
    draganddropquestion: "Drag and drop the correct condition so the program prints <code class='w3-codespan'>Pass</code> when <code class='w3-codespan'>score</code> is 95.",
    options: ["score > 100", "score >= 50", "score == 0", "score < 50"],
    correct: [1]
  },
  {
    draganddroptext: "<code>int number = 5;<br>String result = (number % 2 == 0) ? \"___\" : \"___\";<br>System.out.println(result);</code>",
    draganddropquestion: "Drag and drop the correct results so the program prints <code class='w3-codespan'>Odd</code> when the number is 5.",
    options: ["Even", "Odd", "True", "False"],
    correct: [0,1]
  },
  {
    question: "True or False:<br>The ternary operator consists of three operands: a condition, a result for true, and a result for false.",
    options: [
      "True",      
      "False"     
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_conditions5.htm"
  },
  {
    question: "What will be the result of the following code:<br><code class='codeblock'>int time = 22;<br>String res = (time < 18) ? &quot;Good day.&quot; : &quot;Good evening.&quot;;<br>System.out.println(res);</code>",
    options: [
      "Good day.",      
      "Good evening.",
      "No output",      
      "Error"     
    ],
    correct: 1
  }
]