window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "echo",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>echo -n</code> to print <code class='w3-codespan'>Hello, </code> without a new line, then a second <code class='w3-codespan'>echo</code> to print <code class='w3-codespan'>World!</code> on the same line</li>" +
        "<li style='margin-top:8px'>Use <strong>one</strong> <code class='w3-codespan'>echo -e</code> command with <code class='w3-codespan'>\\n</code> to print <code class='w3-codespan'>Line 1</code> and <code class='w3-codespan'>Line 2</code> on two lines</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Hello, World!</code><br><code class='w3-codespan'>Line 1</code><br><code class='w3-codespan'>Line 2</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "echo -n \"Hello, \"\n" +
        "echo \"World!\"\n" +
        "echo -e \"Line 1\\nLine 2\"\n",
      expectedOutput: "Hello, World!\nLine 1\nLine 2",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "echoN",
          label: "Print without a new line using <strong>echo -n</strong>",
          pattern: "^[^#\\n]*\\becho\\s+-[a-zA-Z]*[n][a-zA-Z]*\\s",
          flags: "im",
          linePattern: "\\becho\\s+-[a-zA-Z]*[n]",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoE",
          label: "Print two lines with <strong>echo -e</strong> and <strong>\\n</strong>",
          pattern: "^[^#\\n]*\\becho\\s+-[a-zA-Z]*[e][a-zA-Z]*\\s[^\\n]*\\\\n",
          flags: "im",
          linePattern: "\\becho\\s+-[a-zA-Z]*[e]",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
