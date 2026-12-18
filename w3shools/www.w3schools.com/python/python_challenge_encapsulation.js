window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "encapsulation",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class <code class='w3-codespan'>ScoreBoard</code></li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>__init__</code> with a <code class='w3-codespan'>score</code> parameter and store it as a private attribute</li>" +
        "<li style='margin-top:8px'>Add a method called <code class='w3-codespan'>get_score</code> that returns the private score</li>" +
        "<li style='margin-top:8px'>Create an object <code class='w3-codespan'>s1</code> with a score of <strong>0</strong></li>" +
        "<li style='margin-top:8px'>Print the score of <code class='w3-codespan'>s1</code></li>" +
        "</ol>",
      starter:
        "# Create the ScoreBoard class\n\n\n\n\n\n\n\n" +
        "# Create an object\n\n" +
        "# Print the score\n\n",
      solution:
        "# Create the ScoreBoard class\n" +
        "class ScoreBoard:\n" +
        "  def __init__(self, score):\n" +
        "    self.__score = score\n\n" +
        "  def get_score(self):\n" +
        "    return self.__score\n\n" +
        "# Create an object\n" +
        "s1 = ScoreBoard(0)\n\n" +
        "# Print the score\n" +
        "print(s1.get_score())\n",
      requirements: [
        { type: "regex", id: "hasClass", label: "Create class <code class=\"w3-codespan\">ScoreBoard</code>", pattern: "^[^#\\n]*class\\s+ScoreBoard\\s*:", flags: "m", linePattern: "class\\s+ScoreBoard\\s*:", lineFlags: "" },
        { type: "regex", id: "hasPrivate", label: "Store score as a private attribute", pattern: "^[^#\\n]*self\\.__score\\s*=\\s*score", flags: "m", linePattern: "self\\.__score\\s*=|def\\s+__init__\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasGetter", label: "Add method <code class=\"w3-codespan\">get_score</code> that returns the private score", pattern: "^[^#\\n]*def\\s+get_score\\s*\\(\\s*self\\s*\\)\\s*:[\\s\\S]*?return\\s+self\\.__score", flags: "m", linePattern: "def\\s+get_score\\s*\\(|return\\s+self\\.__score", lineFlags: "" },
        { type: "regex", id: "hasObj", label: "Create <code class=\"w3-codespan\">s1 = ScoreBoard(0)</code>", pattern: "^[^#\\n]*s1\\s*=\\s*ScoreBoard\\s*\\(\\s*0\\s*\\)", flags: "m", linePattern: "s1\\s*=\\s*ScoreBoard\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print the score of <code class=\"w3-codespan\">s1</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*s1\\.get_score\\s*\\(\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*s1\\.get_score\\s*\\(\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*self\\.score\\s*=(?!.*_)", flags: "m", msg: "Use double underscores for a private attribute: <code class='w3-codespan'>self.__score</code>." },
        { pattern: "^[^#\\n]*def\\s+get_score\\s*\\(\\s*\\)", flags: "m", msg: "Don't forget <code class='w3-codespan'>self</code>: <code class='w3-codespan'>def get_score(self)</code>." },
        { pattern: "^\\s*#\\s*(print|import|class|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
