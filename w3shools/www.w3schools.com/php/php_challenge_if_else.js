window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "if_else",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$score</code> with the value <strong>75</strong></li>" +
        "<li style='margin-top:8px'>Use an <code class='w3-codespan'>if</code> statement to print <strong>Pass</strong> when <code class='w3-codespan'>$score</code> is 50 or more</li>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>else</code> part that prints <strong>Fail</strong> otherwise</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print <code class='w3-codespan'>Pass</code>.</p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$score = 75;\n" +
        "if ($score >= 50) {\n" +
        "  echo \"Pass\";\n" +
        "} else {\n" +
        "  echo \"Fail\";\n" +
        "}\n" +
        "?>\n",
      expectedOutput: "Pass",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "var",
          label: "Create <strong>$score</strong>",
          pattern: "^[^/#\\n]*\\$score\\s*=[^=]",
          flags: "im",
          linePattern: "\\$score\\s*=[^=]",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "ifStmt",
          label: "Use an <strong>if</strong> statement that compares <strong>$score</strong>",
          pattern: "^[^/#\\n]*\\bif\\s*\\((?=[^)]*\\$score)[^)]*([<>]|[=!]=)",
          flags: "im",
          linePattern: "\\bif\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "elsePart",
          label: "Add an <strong>else</strong> part",
          pattern: "^[^/#\\n]*\\belse\\b",
          flags: "im",
          linePattern: "\\belse\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
