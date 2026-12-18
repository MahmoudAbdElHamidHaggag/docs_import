window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "constants",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>define()</code> to create a constant named <code class='w3-codespan'>GREETING</code> with the value <strong>Hello</strong></li>" +
        "<li style='margin-top:8px'>Use the <code class='w3-codespan'>const</code> keyword to create a constant named <code class='w3-codespan'>COLOR</code> with the value <strong>red</strong></li>" +
        "<li style='margin-top:8px'>Print both constants, each on its own line</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>Hello</code><br><code class='w3-codespan'>red</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "define(\"GREETING\", \"Hello\");\n" +
        "const COLOR = \"red\";\n" +
        "echo GREETING . \"\\n\";\n" +
        "echo COLOR . \"\\n\";\n" +
        "?>\n",
      expectedOutput: "Hello\nred",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "define",
          label: "Create <strong>GREETING</strong> with <strong>define()</strong>",
          pattern: "^[^/#\\n]*\\bdefine\\s*\\(\\s*['\"]GREETING['\"]\\s*,",
          flags: "im",
          linePattern: "\\bdefine\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "const",
          label: "Create <strong>COLOR</strong> with the <strong>const</strong> keyword",
          pattern: "^[^/#\\n]*\\bconst\\s+COLOR\\s*=",
          flags: "im",
          linePattern: "\\bconst\\s+COLOR\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "printBoth",
          label: "<strong>Print</strong> both constants",
          pattern: "^(?=[\\s\\S]*\\b(echo|print|printf|sprintf)\\b[^;]*\\bGREETING\\b)(?=[\\s\\S]*\\b(echo|print|printf|sprintf)\\b[^;]*\\bCOLOR\\b)",
          flags: "im",
          linePattern: "\\b(echo|print)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
