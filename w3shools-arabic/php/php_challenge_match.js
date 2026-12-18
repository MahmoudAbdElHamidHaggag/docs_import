window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "match",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$day</code> with the value <strong>6</strong></li>" +
        "<li style='margin-top:8px'>Create <code class='w3-codespan'>$text</code> with a <code class='w3-codespan'>match</code> expression on <code class='w3-codespan'>$day</code>: the values <strong>1, 2, 3, 4, 5</strong> give <strong>\"Weekday\"</strong>, the values <strong>6, 0</strong> give <strong>\"Weekend\"</strong>, and the <code class='w3-codespan'>default</code> gives <strong>\"Invalid\"</strong></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>$text</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print <code class='w3-codespan'>Weekend</code>.</p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$day = 6;\n" +
        "$text = match($day) {\n" +
        "  1, 2, 3, 4, 5 => \"Weekday\",\n" +
        "  6, 0 => \"Weekend\",\n" +
        "  default => \"Invalid\",\n" +
        "};\n" +
        "echo $text;\n" +
        "?>\n",
      expectedOutput: "Weekend",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "var",
          label: "Create <strong>$day</strong>",
          pattern: "^[^/#\\n]*\\$day\\s*=[^=>]",
          flags: "im",
          linePattern: "\\$day\\s*=[^=>]",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "matchExpr",
          label: "Use a <strong>match</strong> expression with a <strong>default</strong>",
          pattern: "^[^/#\\n]*\\$text\\s*=\\s*match\\s*\\(\\s*\\$day\\s*\\)\\s*\\{[\\s\\S]*\\bdefault\\s*=>",
          flags: "im",
          linePattern: "\\bmatch\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "printText",
          label: "Print <strong>$text</strong>",
          pattern: "^[^/#\\n]*\\b(echo|print|printf)\\b[^;\\n]*\\$text",
          flags: "im",
          linePattern: "\\b(echo|print)\\b[^;]*\\$text",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
