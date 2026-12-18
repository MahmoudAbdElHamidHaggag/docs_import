qobjects = [
  {
    draganddroptext: "<code>static void myMethod(___ name, ___ age) {<br>&nbsp;&nbsp;System.out.println(name + \" is \" + age);<br>}</code>",
    draganddropquestion: "Fill in the blanks to declare a method with a string and an integer parameter.",
    options: ["String", "int", "char", "double"],
    correct: [0, 1]
  },
  {
    draganddroptext: "<code>static void myMethod(String name, int age) {<br>&nbsp;&nbsp;System.out.println(name + \" is \" + age);<br>}<br><br>public static void main(String[] args) {<br>&nbsp;&nbsp;myMethod(___, ___);<br>}</code>",
    draganddropquestion: "Fill in the blanks to make the code output <code>John is 50</code>.",
    options: ["\"John\"", "'John'", "\"50\"", "50"],
    correct: [0, 3]
  },
  {
    question: "In simple words: Inside a method, what does a parameter act as?",
    options: [
      "A class", 
      "An operator", 
      "A variable", 
      "An array"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_methods3.htm"
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>public class Main {<br>&nbsp;&nbsp;static void myMethod(String fname, int age) {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(fname + &quot; is &quot; + age);<br>&nbsp;&nbsp;}<br><br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;myMethod(&quot;Liam&quot;, 5);<br>&nbsp;&nbsp;}<br>}</code>",
    options: [
      "Liam is 5", 
      "fname is 5",
      "Liam is age",
      "Liam, 5"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_methods5.htm"
  }
]