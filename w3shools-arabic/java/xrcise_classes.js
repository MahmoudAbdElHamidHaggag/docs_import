qobjects = [
  {
    draganddroptext: "<code>public ___ Main {<br>&nbsp;&nbsp;int x = 5;<br>}</code>",
    draganddropquestion: "Fill in the correct keyword to declare the class.",
    options: ["object", "class", "new", "Main"],
    correct: [1]
  },
  {
    draganddroptext: "<code>class Main {<br>&nbsp;&nbsp;int x = 5;<br>}<br><br>public class Program {<br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;Main myObj = ___ Main();<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(myObj.___);<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Create an object of the Main class and access its attribute.",
    options: ["class", "new", "x", "y"],
    correct: [1, 2]
  },
  {
    question: "True or False:<br>A Class is like a &quot;blueprint&quot; for creating objects.",
    options: [
      "True",      
      "False"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_classes1.htm"
  },
  {
    fillintheblanks: "exercise_classes2.htm"
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>int x = 5;<br><br>public static void main(String[] args) {<br>&nbsp;&nbsp;Main myObj = new Main();<br>&nbsp;&nbsp;System.out.println(myObj.x);<br>}</code>",
    options: [
      "5", 
      "55",
      "Main",
      "myObj",
      "x"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>A class must have a matching filename.",
    options: [
      "True",      
      "False"
    ],
    correct: 0
  }
]