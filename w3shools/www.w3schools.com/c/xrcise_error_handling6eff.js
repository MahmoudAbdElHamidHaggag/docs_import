qobjects = [
  {
    draganddroptext: "<code class='notranslate'>FILE *fptr = fopen(\"scores.txt\", \"r\");<br>if (fptr ___ NULL) {<br>&nbsp;&nbsp;printf(\"Error opening file.\");<br>}</code>",
    draganddropquestion: "Drag and drop the operator that checks if the file could not be opened.",
    options: ["!=", "==", "="],
    correct: [1]
  },
  {
    question: "The file \"nothing.txt\" does not exist. What does this code print?<br><code class='codeblock notranslate'>FILE *fptr = fopen(\"nothing.txt\", \"r\");<br>if (fptr == NULL) {<br>&nbsp;&nbsp;printf(\"Error opening file.\");<br>}</code>",
    options: [
      "Error opening file.",
      "nothing.txt",
      "Nothing"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>int main() {<br>&nbsp;&nbsp;printf(\"All done!\");<br>&nbsp;&nbsp;return ___;<br>}</code>",
    draganddropquestion: "Drag and drop the value that tells the operating system that the program finished with no errors.",
    options: ["1", "0", "-1"],
    correct: [1]
  },
  {
    draganddroptext: "<code class='notranslate'>if (fptr == NULL) {<br>&nbsp;&nbsp;___(\"Error opening file\");<br>}</code>",
    draganddropquestion: "Drag and drop the function that prints your message, followed by a description of the error.",
    options: ["fopen", "perror", "fclose"],
    correct: [1]
  },
  {
    question: "This code crashes when the file does not exist. What is missing?<br><code class='codeblock notranslate'>char line[100];<br>FILE *fptr = fopen(\"scores.txt\", \"r\");<br>fgets(line, 100, fptr);</code>",
    options: [
      "A check if <code class='w3-codespan notranslate'>fptr</code> is <code class='w3-codespan notranslate'>NULL</code>, before you use it",
      "A second <code class='w3-codespan notranslate'>fopen()</code>",
      "Nothing is missing"
    ],
    correct: 0
  }
]
