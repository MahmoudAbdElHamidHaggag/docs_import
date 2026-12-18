window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "operators",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Calculate <code class='w3-codespan'>a + b</code> inside <code class='w3-codespan'>$(( ))</code> and store it in a variable <code class='w3-codespan'>sum</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>sum</code> with <code class='w3-codespan'>echo</code></li>" +
        "<li style='margin-top:8px'>Print the remainder of <code class='w3-codespan'>a</code> divided by <code class='w3-codespan'>b</code>, using the <code class='w3-codespan'>%</code> operator inside <code class='w3-codespan'>$(( ))</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>22</code><br><code class='w3-codespan'>2</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Two numbers to work with\n" +
        "a=17\n" +
        "b=5\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Two numbers to work with\n" +
        "a=17\n" +
        "b=5\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "sum=$((a + b))\n" +
        "echo $sum\n" +
        "echo $((a % b))\n",
      expectedOutput: "22\n2",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "sumVar",
          label: "Store <strong>a + b</strong> in <strong>sum</strong> with <strong>$(( ))</strong>",
          pattern: "^[^#\\n]*\\bsum=[\"']?\\$\\(\\(\\s*(\\$?\\{?a\\}?\\s*\\+\\s*\\$?\\{?b|\\$?\\{?b\\}?\\s*\\+\\s*\\$?\\{?a)\\}?\\s*\\)\\)",
          flags: "im",
          linePattern: "\\bsum=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoSum",
          label: "Print <strong>$sum</strong> with <strong>echo</strong>",
          pattern: "^[^#\\n]*\\becho\\b[^\\n]*\\$\\{?sum\\b",
          flags: "im",
          linePattern: "\\becho\\b[^\\n]*\\$\\{?sum\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "modulus",
          label: "Use the <strong>%</strong> operator on <strong>a</strong> and <strong>b</strong>",
          pattern: "^[^#\\n]*\\$\\(\\(\\s*\\$?\\{?a\\}?\\s*%\\s*\\$?\\{?b\\}?\\s*\\)\\)",
          flags: "im",
          linePattern: "%",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
