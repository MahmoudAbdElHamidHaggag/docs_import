window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "syntax",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Between the <code class='w3-codespan'>&lt;?php</code> and <code class='w3-codespan'>?&gt;</code> tags, use <code class='w3-codespan'>echo</code> to print <code class='w3-codespan'>Hello World!</code> on its own line</li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$color</code> with the value <strong>red</strong></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>My car is red</code> on the next line, using the variable <code class='w3-codespan'>$color</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>Hello World!</code><br><code class='w3-codespan'>My car is red</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "echo \"Hello World!\\n\";\n" +
        "$color = \"red\";\n" +
        "echo \"My car is $color\\n\";\n" +
        "?>\n",
      expectedOutput: "Hello World!\nMy car is red",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "echoHello",
          label: "Use <strong>echo</strong> to print the text",
          pattern: "^[^/#\\n]*\\becho\\b",
          flags: "im",
          linePattern: "\\becho\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "colorVar",
          label: "Create the variable <strong>$color</strong>",
          pattern: "^[^/#\\n]*\\$color\\s*=",
          flags: "im",
          linePattern: "\\$color\\s*=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "useColor",
          label: "Print the sentence <strong>using $color</strong>",
          pattern: "^[^/#\\n]*\\b(echo|print|printf|sprintf)\\b[^;\\n]*\\$color\\b|^[^/#\\n]*\\$(?!color\\b)\\w+\\s*\\.?=[^;\\n]*\\$color\\b",
          flags: "im",
          linePattern: "\\b(echo|print)\\b[^;\\n]*\\$color\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
