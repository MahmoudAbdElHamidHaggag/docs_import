window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "functions",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Define a function <code class='w3-codespan'>square</code> that prints <code class='w3-codespan'>$(( $1 * $1 ))</code> with <code class='w3-codespan'>echo</code></li>" +
        "<li style='margin-top:8px'>Call <code class='w3-codespan'>square 4</code> inside <code class='w3-codespan'>$( )</code> and store the output in a variable <code class='w3-codespan'>result</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>The square of 4 is</code> followed by <code class='w3-codespan'>$result</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>The square of 4 is 16</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "square() {\n" +
        "  echo $(($1 * $1))\n" +
        "}\n" +
        "result=$(square 4)\n" +
        "echo \"The square of 4 is $result\"\n",
      expectedOutput: "The square of 4 is 16",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "squareFunc",
          label: "Define <strong>square</strong> that prints <strong>$(( $1 * $1 ))</strong>",
          pattern: "^[^#\\n]*(\\bfunction\\s+square\\b|\\bsquare\\s*\\(\\s*\\))[\\s\\S]*?\\{[\\s\\S]*?\\becho\\b[^\\n]*\\$\\(\\(\\s*\\$\\{?1\\}?\\s*\\*\\s*\\$\\{?1\\}?\\s*\\)\\)",
          flags: "im",
          linePattern: "(\\bfunction\\s+square\\b|\\bsquare\\s*\\(\\s*\\))",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "callSquare",
          label: "Store <strong>$(square 4)</strong> in <strong>result</strong>",
          pattern: "^[^#\\n]*\\bresult=[\"']?\\$\\(\\s*square\\s+[\"']?4[\"']?\\s*\\)",
          flags: "im",
          linePattern: "\\bresult=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoResult",
          label: "Print <strong>$result</strong>",
          pattern: "^[^#\\n]*\\b(echo|printf)\\b[^\\n]*\\$\\{?result\\b",
          flags: "im",
          linePattern: "\\b(echo|printf)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
