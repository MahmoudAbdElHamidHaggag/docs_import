qobjects = [
  {
    draganddroptext: "<code>___ myUnion {<br>&nbsp;&nbsp;int myNum;<br>&nbsp;&nbsp;char myLetter;<br>};<br><br>int main() {<br>&nbsp;&nbsp;union myUnion u1;<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct keyword to declare a union named myUnion.",
    options: ["struct", "union", "enum", "un"],
    correct: [1]
  },
  {
    draganddroptext: "<code>union Data {<br>&nbsp;&nbsp;int myNum;<br>&nbsp;&nbsp;char myString[30];<br>};<br><br>int main() {<br>&nbsp;&nbsp;union Data d1;<br>&nbsp;&nbsp;strcpy(d1.___, \"Hello\");<br>&nbsp;&nbsp;printf(\"%s\", d1.myString);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the correct member name to copy a string into the char array inside the union.",
    options: ["myNum", "myString", "myLetter"],
    correct: [1]
  },
  {
    question: "What is the main difference between a struct and a union in C?",
    options: [
      "A struct can store different types, a union cannot",
      "A union can store different types, a struct cannot",
      "In a struct, members have separate memory; in a union, members share the same memory",
      "A struct can only store integers, a union can store any type"
    ],
    correct: 2
  },
  {
    question: "What will the following code output?<br><code class='codeblock'>union myUnion {<br>&nbsp;&nbsp;int myNum;<br>&nbsp;&nbsp;char myLetter;<br>};<br><br>int main() {<br>&nbsp;&nbsp;union myUnion u1;<br>&nbsp;&nbsp;u1.myNum = 1000;<br>&nbsp;&nbsp;u1.myLetter = 'A';<br>&nbsp;&nbsp;printf(\"%c\", u1.myLetter);<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "1000",
      "A",
      "Error",
      "Unknown value"
    ],
    correct: 1
  },
  {
    question: "If the largest member of a union takes up 36 bytes, what will be the size of the union?",
    options: [
      "36 bytes",
      "4 bytes",
      "40 bytes"
    ],
    correct: 0
  }
]
