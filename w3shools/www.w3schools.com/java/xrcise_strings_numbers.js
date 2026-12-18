qobjects = [
  {
    draganddroptext: "<code>int a = 10;<br>int b = 20;<br>System.out.println(a ___ b);</code>",
    draganddropquestion: "Drag and drop the correct operator to add two integers <code class='w3-codespan'>a</code> and <code class='w3-codespan'>b</code>.",
    options: ["+", "-", "*", "&"],
    correct: [0]
  },
  {
    draganddroptext: "<code>String first = \"Hello\";<br>String second = \"World\";<br>System.out.println(first ___ second);</code>",
    draganddropquestion: "Drag and drop the correct operator to concatenate the two strings <code class='w3-codespan'>first</code> and <code class='w3-codespan'>second</code>.",
    options: ["+", "-", "*", ","],
    correct: [0]
  },  
  {
    question: "Java uses the + operator for both addition and concatenation.<br><br>True or False:<br>Strings are added and numbers are concatenated.",
    options: [
      "True",      
      "False"
    ],
    correct: 1
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>int x = 50;</code><br><code class='codeblock'>int y = 25;</code><br><code class='codeblock'>int z = x + y;</code><br><code class='codeblock'>System.out.println(z);</code>",
    options: [
      "5025",      
      "50",
      "25",
      "75"
    ],
    correct: 3
  },
  {
    question: "What is the output of the following code?<br><code class='codeblock'>String x = &quot;50&quot;;</code><br><code class='codeblock'>String y = &quot;25&quot;;</code><br><code class='codeblock'>String z = x + y;</code><br><code class='codeblock'>System.out.println(z);</code>",
    options: [
      "75",
      "50",
      "25",
      "5025"      
    ],
    correct: 3
  }
]