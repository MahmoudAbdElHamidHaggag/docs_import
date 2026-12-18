window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "echo_print",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>echo</code> to print <code class='w3-codespan'>Hello</code> on its own line</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>print</code> to print <code class='w3-codespan'>World</code> on the next line</li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$txt</code> with the value <strong>W3Schools.com</strong>, then use <code class='w3-codespan'>echo</code> with two parameters separated by a comma to print <code class='w3-codespan'>I love W3Schools.com</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>Hello</code><br><code class='w3-codespan'>World</code><br><code class='w3-codespan'>I love W3Schools.com</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "echo \"Hello\\n\";\n" +
        "print \"World\\n\";\n" +
        "$txt = \"W3Schools.com\";\n" +
        "echo \"I love \", $txt, \"\\n\";\n" +
        "?>\n",
      expectedOutput: "Hello\nWorld\nI love W3Schools.com",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "echo",
          label: "Use <strong>echo</strong> to print",
          pattern: "^[^/#\\n]*\\becho\\b[\\s\\S]*^[^/#\\n]*\\bprint\\b[\\s\\S]*^[^/#\\n]*\\becho\\b",
          flags: "im",
          linePattern: "\\becho\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "print",
          label: "Use <strong>print</strong> to print",
          pattern: "^[^/#\\n]*\\bprint\\b",
          flags: "im",
          linePattern: "\\bprint\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "multiParam",
          label: "<strong>echo</strong> the text and <strong>$txt</strong> as separate parameters",
          pattern: "^[^/#\\n]*\\$txt\\s*=\\s*['\"]?[^'\"\\s;][\\s\\S]*?^[^/#\\n]*\\becho\\b[^;\\n]*,[^;\\n]*\\$txt\\b",
          flags: "im",
          linePattern: "\\becho\\b[^;\\n]*,[^;\\n]*\\$txt\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
