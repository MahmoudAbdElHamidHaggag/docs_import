qobjects = [
  {
    draganddroptext: "<code>int[] numbers = {1, 2, 3};<br>___ (int ___ : ___) {<br>&nbsp;&nbsp;System.out.println(num);<br>}</code>",
    draganddropquestion: "Complete the loop to print all numbers in the array.",
    options: ["i", "j", "numbers", "array", "for", "num"],
    correct: [4, 5, 2]
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>String[] cars = {&quot;Volvo&quot;, &quot;BMW&quot;, &quot;Ford&quot;};<br>for (int i = 0; i < cars.length; i++) {<br>&nbsp;&nbsp;System.out.println(cars[i]);<br>}</code>",
    options: [
      "Volvo<br>BMW<br>Ford",  
      "0<br>1<br>2",  
      "Volvo, BMW, Ford",  
      "Volvo,<br>BMW,<br>Ford",  
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_arrays5.htm"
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
  }
]
