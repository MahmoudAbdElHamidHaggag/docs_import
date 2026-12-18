qobjects = [
  {
    draganddroptext: "<code>int[] numbers = {10, 20, 30};<br>for (int num : ___) {<br>&nbsp;&nbsp;System.out.println(___);<br>}</code>",
    draganddropquestion: "Fill in the blanks to complete a for-each loop.",
    options: ["i", "numbers", "while", "index", "list", "num"],
    correct: [1, 5]
  },
  {
    draganddroptext: "<code>___ cars = {\"Volvo\", \"BMW\", \"Ford\"};<br>for (___ car : ___) {<br>&nbsp;&nbsp;System.out.println(car);<br>}</code>",
    draganddropquestion: "Complete the for-each loop to print all car names.",
    options: ["String", "cars", "value", "String[]", "item", "array"],
    correct: [3, 0, 1]
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>int[] myNumbers = {1, 2, 3, 4, 5};<br>for (int num : myNumbers) {<br>&nbsp;&nbsp;System.out.println(num);<br>}</code>",
    options: [
      "1",
      "0<br>1<br>2<br>3<br>4",
      "15",
      "1<br>2<br>3<br>4<br>5"
    ],
    correct: 3
  },
  {
    question: "True or False:<br>You can use a for-each loop to loop through elements in a switch statement.",
    options: [
      "True", 
      "False",
    ],
    correct: 1
  },
  {
    fillintheblanks: "exercise_while_loop4.htm"
  }
]
