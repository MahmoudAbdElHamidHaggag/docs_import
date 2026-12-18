qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>struct Student students[3] = {<br>&nbsp;&nbsp;{\"Liam\", 20},<br>&nbsp;&nbsp;{\"Anja\", 22},<br>&nbsp;&nbsp;{\"Jenny\", 21}<br>};<br>printf(\"%s\", students[1].name);</code>",
    options: [
      "Liam",
      "Anja",
      "Jenny"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code class='notranslate'>struct Student {<br>&nbsp;&nbsp;char name[20];<br>&nbsp;&nbsp;int age;<br>};<br><br>struct Student students[3] = {<br>&nbsp;&nbsp;{\"Liam\", 20},<br>&nbsp;&nbsp;{\"Anja\", 22},<br>&nbsp;&nbsp;{\"Jenny\", 21}<br>};<br>printf(\"%d\", students[2].___);</code>",
    draganddropquestion: "Drag and drop the missing part to print the age of Jenny.",
    options: ["name", "age", "Jenny"],
    correct: [1]
  },
  {
    question: "This code should change the name of the first student to \"Lucas\", but it gives an error. What is wrong?<br><code class='codeblock notranslate'>students[0].name = \"Lucas\";</code>",
    options: [
      "You cannot use <code class='w3-codespan notranslate'>=</code> for strings. Use <code class='w3-codespan notranslate'>strcpy(students[0].name, \"Lucas\");</code>",
      "It should be <code class='w3-codespan notranslate'>students[1]</code>",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>for (i = 0; i &lt; 3; i++) {<br>&nbsp;&nbsp;printf(\"%s\\n\", students[___].name);<br>}</code>",
    draganddropquestion: "Drag and drop the index, so the loop prints the names of all the students.",
    options: ["0", "i", "3"],
    correct: [1]
  },
  {
    question: "One of the students has a birthday. What does this code print?<br><code class='codeblock notranslate'>struct Student students[3] = {<br>&nbsp;&nbsp;{\"Liam\", 20},<br>&nbsp;&nbsp;{\"Anja\", 22},<br>&nbsp;&nbsp;{\"Jenny\", 21}<br>};<br>students[1].age = 23;<br>printf(\"%s is %d\", students[1].name, students[1].age);</code>",
    options: [
      "Liam is 23",
      "Anja is 23",
      "Anja is 22"
    ],
    correct: 1
  }
]
