window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "variables",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$x</code> with the value <strong>5</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>$y</code> with the value <strong>4</strong></li>" +
        "<li style='margin-top:8px'>Print the sum of <code class='w3-codespan'>$x</code> and <code class='w3-codespan'>$y</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The program should print:<br><code class='w3-codespan'>9</code></p>",
      starter:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "\n" +
        "?>\n",
      solution:
        "<?php\n" +
        "// Write your PHP code below\n" +
        "$x = 5;\n" +
        "$y = 4;\n" +
        "echo $x + $y;\n" +
        "?>\n",
      expectedOutput: "9",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "varX",
          label: "Create <strong>$x</strong> with the value 5",
          pattern: "^[^/#\\n]*\\$x\\s*=\\s*['\"]?5\\b",
          flags: "im",
          linePattern: "\\$x\\s*=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "varY",
          label: "Create <strong>$y</strong> with the value 4",
          pattern: "^[^/#\\n]*\\$y\\s*=\\s*['\"]?4\\b",
          flags: "im",
          linePattern: "\\$y\\s*=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "sum",
          label: "<strong>Add</strong> the two variables and print the result",
          pattern: "^[^/#\\n]*\\$\\w+\\s*\\+\\s*\\$\\w+|^[^/#\\n]*\\$\\w+\\s*\\+=\\s*\\$\\w+|^[^/#\\n]*\\barray_sum\\s*\\(|^[^/#\\n]*\\{\\s*\\$\\w+\\s*\\}['\"]?\\s*\\+\\s*['\"]?\\{\\s*\\$\\w+\\s*\\}",
          flags: "im",
          linePattern: "\\$\\w+\\s*\\+\\s*\\$\\w+",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*(//|#).*\\b(echo|print)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>//</code> at the start of the line." }
      ]
    }
  ]
};
