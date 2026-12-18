window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "if_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>age</code> with the value <strong>20</strong></li>" +
        "<li style='margin-top:8px'>Write an <code class='w3-codespan'>if</code> statement that prints <strong>\"Child\"</strong> if age is less than 13</li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>elif</code> that prints <strong>\"Teenager\"</strong> if age is less than 18</li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>else</code> that prints <strong>\"Adult\"</strong></li>" +
        "</ol>",
      starter:
        "# Create age variable\n" +
        "\n" +
        "# Write if/elif/else\n" +
        "\n",
      solution:
        "# Create age variable\n" +
        "age = 20\n" +
        "\n" +
        "# Write if/elif/else\n" +
        "if age < 13:\n" +
        "  print(\"Child\")\n" +
        "elif age < 18:\n" +
        "  print(\"Teenager\")\n" +
        "else:\n" +
        "  print(\"Adult\")\n",
      requirements: [
        { type: "regex", id: "hasAge", label: "Create <code class=\"w3-codespan\">age</code> with value <strong>20</strong>", pattern: "^[^#\\n]*age\\s*=\\s*20\\b", flags: "m", linePattern: "age\\s*=\\s*20\\b", lineFlags: "" },
        { type: "regex", id: "hasIf", label: "Write <code class=\"w3-codespan\">if</code> that prints <strong>\"Child\"</strong>", pattern: "^[^#\\n]*age\\s*=\\s*20[\\s\\S]*^[^#\\n]*if\\s+age\\s*<\\s*13\\s*:[\\s\\S]*?print\\s*\\(\\s*[\"']Child[\"']\\s*\\)", flags: "m", linePattern: "if\\s+age\\s*<\\s*13\\s*:|print\\s*\\(\\s*[\"']Child[\"']\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasElif", label: "Add <code class=\"w3-codespan\">elif</code> that prints <strong>\"Teenager\"</strong>", pattern: "^[^#\\n]*elif\\s+age\\s*<\\s*18\\s*:[\\s\\S]*?print\\s*\\(\\s*[\"']Teenager[\"']\\s*\\)", flags: "m", linePattern: "elif\\s+age\\s*<\\s*18\\s*:|print\\s*\\(\\s*[\"']Teenager[\"']\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasElse", label: "Add <code class=\"w3-codespan\">else</code> that prints <strong>\"Adult\"</strong>", pattern: "^[^#\\n]*else\\s*:[\\s\\S]*?print\\s*\\(\\s*[\"']Adult[\"']\\s*\\)", flags: "m", linePattern: "else\\s*:|print\\s*\\(\\s*[\"']Adult[\"']\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*if\\s+age\\s*<\\s*13[\\s\\S]*^[^#\\n]*if\\s+age\\s*<\\s*18", flags: "m", msg: "Use <code class='w3-codespan'>elif</code> instead of a second <code class='w3-codespan'>if</code> to chain conditions." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." },
        { pattern: "^[^#\\n]*if\\s*\\([\\s\\S]*\\)", flags: "m", msg: "In Python, <code class='w3-codespan'>if</code> does not need parentheses. Use <code class='w3-codespan'>if age < 13:</code> instead." }
      ]
    }
  ]
};
