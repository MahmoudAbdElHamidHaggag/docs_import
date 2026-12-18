qobjects = [
    {
    question: "Which operator is used to access members of a struct through a pointer?",
    options: [
      "The dot (.) operator",
      "The arrow (->) operator",
      "The ampersand (&) operator",
      "The plus (+) operator"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code>struct Car {<br>&nbsp;&nbsp;char brand[50];<br>&nbsp;&nbsp;int year;<br>};<br><br>int main() {<br>&nbsp;&nbsp;struct Car car = {\"Toyota\", 2020};<br><br>&nbsp;&nbsp;struct Car *ptr = &amp;car;<br><br>&nbsp;&nbsp;printf(\"Brand: %s\\n\", ptr___brand);<br>&nbsp;&nbsp;<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct operator to access struct members through a pointer.",
    options: [".", "->", "&"],
    correct: [1]
  },
  {
    question: "What will the following code output?<br><code class='codeblock'>struct Car {<br>&nbsp;&nbsp;char brand[50];<br>&nbsp;&nbsp;int year;<br>};<br><br>int main() {<br>&nbsp;&nbsp;struct Car car = {\"Ford\", 2015};<br>&nbsp;&nbsp;struct Car *ptr = &amp;car;<br>&nbsp;&nbsp;printf(\"%s %d\", ptr-&gt;brand, ptr-&gt;year);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "Ford 2015",
      "Ford 0",
      "Error",
      "brand year"
    ],
    correct: 0
  },
  {
    question: "True or False on Struct Pointers:<br>Instead of copying a whole struct, you can just pass a pointer.",
    options: [
      "True",
      "False"
    ],
    correct: 0
  }
]
