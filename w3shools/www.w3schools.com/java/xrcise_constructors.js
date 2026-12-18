qobjects = [
  {
    draganddroptext: "<code>public class Main {<br>&nbsp;&nbsp;public ___() {<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(\"Constructor called\");<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Fill in the correct name to complete the constructor.",
    options: ["Main", "void", "class", "static"],
    correct: [0]
  },
  {
    draganddroptext: "<code>public class Main {<br>&nbsp;&nbsp;int x;<br><br>&nbsp;&nbsp;public Main(int y) {<br>&nbsp;&nbsp;&nbsp;&nbsp;x = ___;<br>&nbsp;&nbsp;}<br><br>&nbsp;&nbsp;public static void main(String[] args) {<br>&nbsp;&nbsp;&nbsp;&nbsp;Main myObj = new Main(___);<br>&nbsp;&nbsp;&nbsp;&nbsp;System.out.println(myObj.x);<br>&nbsp;&nbsp;}<br>}</code>",
    draganddropquestion: "Complete the parameterized constructor and call it with the value 10.",
    options: ["x", "y", "10", "Main"],
    correct: [1, 2]
  },  
  {
    question: "True or False:<br>All classes have constructors by default.",
    options: [
      "True", 
      "False"
    ],
    correct: 0
  },
  {
    fillintheblanks: "exercise_classes5.htm"
  },
  {
    question: "True or False:<br>The constructor name must match the class name.",
    options: [
      "True", 
      "False"
    ],
    correct: 0
  },
  {
    question: "True or False:<br>A constructor can have a return type (like void).",
    options: [
      "True", 
      "False"
    ],
    correct: 1
  }
]