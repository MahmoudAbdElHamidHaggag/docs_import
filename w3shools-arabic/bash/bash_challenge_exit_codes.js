window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "exit_codes",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>grep -q</code> to search for <code class='w3-codespan'>Olivia</code> in <code class='w3-codespan'>names.txt</code></li>" +
        "<li style='margin-top:8px'>Right after, save the exit code <code class='w3-codespan'>$?</code> in a variable <code class='w3-codespan'>status</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>Exit code: </code> followed by <code class='w3-codespan'>$status</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Exit code: 1</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Liam\\nEmma\\nNoah\\n' > names.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Liam\\nEmma\\nNoah\\n' > names.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "grep -q \"Olivia\" names.txt\n" +
        "status=$?\n" +
        "echo \"Exit code: $status\"\n",
      expectedOutput: "Exit code: 1",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "grepQuiet",
          label: "Search <strong>names.txt</strong> with <strong>grep -q</strong>",
          pattern: "^(?=[^#\\n]*\\bnames\\.txt\\b)[^#\\n]*\\bgrep\\b(?=[^#\\n]*\\s(-[a-zA-Z]*[q]|--quiet\\b))[^#\\n]*\\bOlivia\\b",
          flags: "im",
          linePattern: "\\bgrep\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "saveStatus",
          label: "Save <strong>$?</strong> in <strong>status</strong>",
          pattern: "^[^#\\n]*\\bstatus=[\"']?\\$\\?",
          flags: "im",
          linePattern: "\\bstatus=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoStatus",
          label: "Print <strong>$status</strong>",
          pattern: "^[^#\\n]*\\b(echo|printf)\\b[^\\n]*\\$\\{?status\\b",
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
