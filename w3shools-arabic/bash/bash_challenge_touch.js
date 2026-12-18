window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "touch",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create two empty files, <code class='w3-codespan'>index.html</code> and <code class='w3-codespan'>style.css</code>, with <code class='w3-codespan'>touch</code></li>" +
        "<li style='margin-top:8px'>Run <code class='w3-codespan'>touch</code> with the <code class='w3-codespan'>-c</code> option on <code class='w3-codespan'>draft.txt</code>: with <code class='w3-codespan'>-c</code>, a file that does not exist is <strong>not</strong> created</li>" +
        "<li style='margin-top:8px'>List the folder with <code class='w3-codespan'>ls</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>index.html</code><br><code class='w3-codespan'>style.css</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder to work in\n" +
        "cd \"$(mktemp -d)\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder to work in\n" +
        "cd \"$(mktemp -d)\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "touch index.html style.css\n" +
        "touch -c draft.txt\n" +
        "ls\n",
      expectedOutput: "index.html\nstyle.css",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "touchFiles",
          label: "Create the files with <strong>touch</strong>",
          pattern: "^[^#\\n]*\\btouch\\b[^\\n;|&#]*\\b(?:index\\.html|style\\.css)\\b",
          flags: "im",
          linePattern: "\\btouch\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "touchC",
          label: "Use <strong>touch -c</strong> on draft.txt",
          pattern: "^[^#\\n]*\\btouch\\b(?=[^\\n;|&#]*\\s(?:-[a-zA-Z0-9]*[c]|--no-create\\b))(?=[^\\n;|&#]*\\bdraft\\.txt\\b)",
          flags: "im",
          linePattern: "\\btouch\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "lsFolder",
          label: "List the folder with <strong>ls</strong>",
          pattern: "^[^#\\n]*\\bls\\b",
          flags: "im",
          linePattern: "\\bls\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
