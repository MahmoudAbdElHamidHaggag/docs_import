window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "math",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Print the lowest value of <strong>0, 150, -8, -200</strong> with <code class='w3-codespan'>min()</code>, followed by a new line (<code class='w3-codespan'>\"\\n\"</code>)</li>" +
        "<li style='margin-top:8px'>Then print the highest value of the same numbers with <code class='w3-codespan'>max()</code>, followed by a new line</li>" +
        "<li style='margin-top:8px'>Then print the square root of <strong>64</strong> with <code class='w3-codespan'>sqrt()</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print three lines:<br><code class='w3-codespan'>-200</code><br><code class='w3-codespan'>150</code><br><code class='w3-codespan'>8</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "echo min(0, 150, -8, -200) . \"\\n\";\n" +
        "echo max(0, 150, -8, -200) . \"\\n\";\n" +
        "echo sqrt(64);\n" +
        "?>\n",
      expectedOutput: "-200\n150\n8",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "min",
          label: "Use <strong>min()</strong>",
          pattern: "^[^/#\\n]*\\bmin\\s*\\(",
          flags: "im",
          linePattern: "\\bmin\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "max",
          label: "Use <strong>max()</strong>",
          pattern: "^[^/#\\n]*\\bmax\\s*\\(",
          flags: "im",
          linePattern: "\\bmax\\s*\\(",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "sqrt",
          label: "Use <strong>sqrt()</strong>",
          pattern: "^[^/#\\n]*\\bsqrt\\s*\\(",
          flags: "im",
          linePattern: "\\bsqrt\\s*\\(",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
