window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "loops",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>total</code> with the value <strong>0</strong></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>for</code> loop over <code class='w3-codespan'>{1..5}</code> that adds each number to <code class='w3-codespan'>total</code></li>" +
        "<li style='margin-top:8px'>After the loop, print <code class='w3-codespan'>total</code> with <code class='w3-codespan'>echo</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>15</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "total=0\n" +
        "for i in {1..5}; do\n" +
        "  total=$((total + i))\n" +
        "done\n" +
        "echo $total\n",
      expectedOutput: "15",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "forLoop",
          label: "Loop over <strong>{1..5}</strong> with <strong>for</strong>",
          pattern: "^[^#\\n]*\\bfor\\s+\\w+\\s+in\\s+\\{1\\.\\.5\\}",
          flags: "im",
          linePattern: "\\bfor\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "addTotal",
          label: "Add each number to <strong>total</strong>",
          pattern: "^[^#\\n]*(\\btotal=[\"']?\\$\\(\\(\\s*(\\$?\\{?total\\}?\\s*\\+\\s*\\$?\\{?\\w+|\\$?\\{?\\w+\\}?\\s*\\+\\s*\\$?\\{?total\\b)|\\(\\(\\s*total\\s*(\\+=|=\\s*total\\s*\\+)|\\blet\\s+[\"']?total\\s*(\\+=|=\\s*\\$?total\\s*\\+)|\\btotal=[\"'\\x60]?(\\$\\[|\\$\\(\\s*expr\\b|\\x60\\s*expr\\b)|\\btotal\\+=)",
          flags: "im",
          linePattern: "\\btotal\\b[^\\n]*\\+",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoTotal",
          label: "Print <strong>$total</strong> with <strong>echo</strong>",
          pattern: "^[^#\\n]*\\becho\\b[^\\n]*\\$\\{?total\\b",
          flags: "im",
          linePattern: "\\becho\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
