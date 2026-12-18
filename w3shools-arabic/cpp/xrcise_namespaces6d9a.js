qobjects = [
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>namespace Easy {<br>&nbsp;&nbsp;int lives = 5;<br>}<br>namespace Hard {<br>&nbsp;&nbsp;int lives = 1;<br>}<br><br>cout &lt;&lt; Hard::lives;</code>",
    options: [
      "5",
      "1",
      "An error, because there are two variables called lives"
    ],
    correct: 1
  },
  {
    draganddroptext: "<code class='notranslate'>namespace Game {<br>&nbsp;&nbsp;int level = 3;<br>}<br><br>cout &lt;&lt; Game___level;</code>",
    draganddropquestion: "Drag and drop the symbol that gets <code class='w3-codespan notranslate'>level</code> from the <code class='w3-codespan notranslate'>Game</code> namespace.",
    options: ["::", ".", "-&gt;"],
    correct: [0]
  },
  {
    question: "This code gives an error. What is wrong?<br><code class='codeblock notranslate'>#include &lt;iostream&gt;<br><br>int main() {<br>&nbsp;&nbsp;cout &lt;&lt; \"Hello World!\";<br>&nbsp;&nbsp;return 0;<br>}</code>",
    options: [
      "<code class='w3-codespan notranslate'>cout</code> is in the <code class='w3-codespan notranslate'>std</code> namespace. Write <code class='w3-codespan notranslate'>std::cout</code>, or add <code class='w3-codespan notranslate'>using namespace std;</code>",
      "<code class='w3-codespan notranslate'>#include &lt;iostream&gt;</code> should be removed",
      "Nothing is wrong"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code class='notranslate'>#include &lt;iostream&gt;<br>using ___ std;<br><br>int main() {<br>&nbsp;&nbsp;cout &lt;&lt; \"Hello World!\";<br>&nbsp;&nbsp;return 0;<br>}</code>",
    draganddropquestion: "Drag and drop the missing keyword, so you can write <code class='w3-codespan notranslate'>cout</code> without <code class='w3-codespan notranslate'>std::</code>.",
    options: ["namespace", "include", "class"],
    correct: [0]
  },
  {
    question: "What does this code print?<br><code class='codeblock notranslate'>namespace Game {<br>&nbsp;&nbsp;int level = 3;<br>}<br>using namespace Game;<br><br>cout &lt;&lt; level;</code>",
    options: [
      "3",
      "Game::level",
      "An error, because Game:: is missing"
    ],
    correct: 0
  }
]
