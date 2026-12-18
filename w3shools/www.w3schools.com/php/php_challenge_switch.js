window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "switch",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$fruit</code> with the value <strong>\"banana\"</strong></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>switch</code> on <code class='w3-codespan'>$fruit</code> with a <code class='w3-codespan'>case</code> for <strong>\"apple\"</strong> (print Red), a case for <strong>\"banana\"</strong> (print Yellow) and a <code class='w3-codespan'>default</code> (print Unknown)</li>" +
        "<li style='margin-top:8px'>End each of the code blocks with <code class='w3-codespan'>break</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print <code class='w3-codespan'>Yellow</code>.</p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$fruit = \"banana\";\n" +
        "switch ($fruit) {\n" +
        "  case \"apple\":\n" +
        "    echo \"Red\";\n" +
        "    break;\n" +
        "  case \"banana\":\n" +
        "    echo \"Yellow\";\n" +
        "    break;\n" +
        "  default:\n" +
        "    echo \"Unknown\";\n" +
        "}\n" +
        "?>\n",
      expectedOutput: "Yellow",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "var",
          label: "Create <strong>$fruit</strong>",
          pattern: "^[^/#\\n]*\\$fruit\\s*=[^=]",
          flags: "im",
          linePattern: "\\$fruit\\s*=[^=]",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "switchCase",
          label: "Use <strong>switch</strong> with <strong>case</strong> and <strong>default</strong>",
          pattern: "^[^/#\\n]*\\bswitch\\s*\\(\\s*\\$fruit\\s*\\)(?=[\\s\\S]*\\bcase\\b)(?=[\\s\\S]*\\bdefault\\s*:)",
          flags: "im",
          linePattern: "\\b(switch|case|default)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "breakKw",
          label: "End the code blocks with <strong>break</strong>",
          pattern: "^[^/#\\n]*\\bbreak\\s*;",
          flags: "im",
          linePattern: "\\bbreak\\s*;",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
