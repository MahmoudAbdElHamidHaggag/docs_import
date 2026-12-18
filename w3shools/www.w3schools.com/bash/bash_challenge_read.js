window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "read",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>read</code> with a here string (<code class='w3-codespan'>&lt;&lt;&lt;</code>) to read <code class='w3-codespan'>Emma Watson</code> into two variables, <code class='w3-codespan'>first</code> and <code class='w3-codespan'>last</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>First: </code> followed by <code class='w3-codespan'>$first</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>Last: </code> followed by <code class='w3-codespan'>$last</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>First: Emma</code><br><code class='w3-codespan'>Last: Watson</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "read -r first last <<< \"Emma Watson\"\n" +
        "echo \"First: $first\"\n" +
        "echo \"Last: $last\"\n",
      expectedOutput: "First: Emma\nLast: Watson",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "readHere",
          label: "Use <strong>read first last</strong> with <strong>&lt;&lt;&lt;</strong>",
          pattern: "^[^#\\n]*\\bread\\b[^\\n]*\\bfirst\\s+last\\b[^\\n]*<<<",
          flags: "im",
          linePattern: "\\bread\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoFirst",
          label: "Print <strong>$first</strong>",
          pattern: "^[^#\\n]*\\b(echo|printf)\\b[^\\n]*\\$\\{?first\\b",
          flags: "im",
          linePattern: "\\b(echo|printf)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoLast",
          label: "Print <strong>$last</strong>",
          pattern: "^[^#\\n]*\\b(echo|printf)\\b[^\\n]*\\$\\{?last\\b",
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
