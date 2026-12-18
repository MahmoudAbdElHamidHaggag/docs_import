qobjects = [
  {
    draganddroptext: "<code>String[][] cars = { {\"Volvo\", \"BMW\"}, {\"Ford\", \"Mazda\"} };<br>System.out.println(cars[1][___]);</code>",
    draganddropquestion: "Drag and drop the correct index to print \"Mazda\".",
    options: ["0", "1", "2", "3"],
    correct: [1]
  },  
  {
    draganddroptext: "<code>int[][] numbers = { {1, 2, 3}, {4, 5, 6} };<br>System.out.println(numbers[___][___]);</code>",
    draganddropquestion: "Drag and drop the correct indexes to print the number <code class='w3-codespan'>6</code>.",
    options: ["0", "1", "2", "3"],
    correct: [1, 2]
  },
  {
    draganddroptext: "<code>______ matrix = { {1, 2}, {3, 4} };</code>",
    draganddropquestion: "Fill in the blanks to declare a 2D array of integers.",
    options: ["int", "[]", "String", "double", "[][]", "array", "{}{}", "()()"],
    correct: [0,4]
  },
  {
    draganddroptext: "<code>int[][] numbers = { {1, 2}, {3, 4} };<br>for (int[] row : numbers) {<br>&nbsp;&nbsp;for (int ___ : ___) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(num);<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Complete the nested for-each loops to print all elements of the 2D array.",
    options: ["row", "col", "4", "j", "num", "numbers"],
    correct: [4, 0]
  },
  {
    question: "What is a multidimensional array?",
    options: [
      "Executed (every time) after the code block has been executed",
      "An empty array",  
      "An array of arrays",  
      "Executed (one time) before the execution of the code block" 
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_arrays6.htm"
  },
  {
    question: "True or False:<br>To access the elements of a multidimensional array, you must specify two indexes.",
    options: [
      "True", 
      "False",
    ],
    correct: 0
  },
  {
    question: "Yes or No:<br>Is it possible to loop through a multidimensional array?",
    options: [
      "Yes", 
      "No",
    ],
    correct: 0
  }
]
