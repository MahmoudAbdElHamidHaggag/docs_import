window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "operators",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create two variables: <code class='w3-codespan'>$x</code> with the value <strong>7</strong> and <code class='w3-codespan'>$y</code> with the value <strong>3</strong></li>" +
        "<li style='margin-top:8px'>Print the remainder of <code class='w3-codespan'>$x</code> divided by <code class='w3-codespan'>$y</code>, using the modulus operator <code class='w3-codespan'>%</code></li>" +
        "<li style='margin-top:8px'>On the next line, print <code class='w3-codespan'>$x</code> raised to the power of <code class='w3-codespan'>$y</code>, using the exponentiation operator <code class='w3-codespan'>**</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print two lines: <code class='w3-codespan'>1</code> and <code class='w3-codespan'>343</code>.</p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$x = 7;\n" +
        "$y = 3;\n" +
        "echo $x % $y . \"\\n\";\n" +
        "echo $x ** $y . \"\\n\";\n" +
        "?>\n",
      expectedOutput: "1\n343",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "vars",
          label: "Create <strong>$x</strong> and <strong>$y</strong>",
          pattern: "^[^/#\\n]*(\\$x\\s*=[^=][\\s\\S]*?\\$y\\s*=[^=]|\\$y\\s*=[^=][\\s\\S]*?\\$x\\s*=[^=])",
          flags: "im",
          linePattern: "\\$[xy]\\s*=[^=]",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "modulus",
          label: "Use the <strong>%</strong> operator",
          pattern: "^[^/#\\n]*(\\$\\w+|\\d+)\\s*%=?\\s*(\\$\\w+|\\d+)",
          flags: "im",
          linePattern: "(\\$\\w+|\\d+)\\s*%=?\\s*(\\$\\w+|\\d+)",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "power",
          label: "Use the <strong>**</strong> operator",
          pattern: "^[^/#\\n]*(\\$\\w+|\\d+)\\s*\\*\\*=?\\s*(\\$\\w+|\\d+)",
          flags: "im",
          linePattern: "(\\$\\w+|\\d+)\\s*\\*\\*=?\\s*(\\$\\w+|\\d+)",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
