window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "syntax",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Run <code class='w3-codespan'>echo \"First command\"</code> and <code class='w3-codespan'>echo \"Second command\"</code> on one line, separated by a semicolon <code class='w3-codespan'>;</code></li>" +
        "<li style='margin-top:8px'>Add a comment (starting with <code class='w3-codespan'>#</code>) that explains what the script does</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>First command</code><br><code class='w3-codespan'>Second command</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "# Print two lines from one line of code\n" +
        "echo \"First command\"; echo \"Second command\"\n",
      expectedOutput: "First command\nSecond command",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "semicolon",
          label: "Two <strong>echo</strong> commands separated by <strong>;</strong>",
          pattern: "^[^#\\n]*\\becho\\b[^;#\\n]*;\\s*echo\\b",
          flags: "im",
          linePattern: "\\becho\\b[^;\\n]*;",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "comment",
          label: "Add your own <strong># comment</strong>",
          pattern: "^(?:[^\\n]*[\\s;])?#(?!!)(?!\\s*Write your Bash code below\\s*$)[^\\n]*\\w",
          flags: "im",
          linePattern: "(?:^|[\\s;])#(?!!)(?!\\s*Write your Bash code below\\s*$)",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
