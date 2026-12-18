window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "ls",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>List the contents of the <code class='w3-codespan'>project</code> folder with <code class='w3-codespan'>ls</code></li>" +
        "<li style='margin-top:8px'>Add the <code class='w3-codespan'>-a</code> option so the hidden file <code class='w3-codespan'>.config</code> is listed too</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>.</code><br><code class='w3-codespan'>..</code><br><code class='w3-codespan'>.config</code><br><code class='w3-codespan'>notes.txt</code><br><code class='w3-codespan'>todo.txt</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir project\n" +
        "touch project/notes.txt project/todo.txt project/.config\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir project\n" +
        "touch project/notes.txt project/todo.txt project/.config\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "ls -a project\n",
      expectedOutput: ".\n..\n.config\nnotes.txt\ntodo.txt",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "lsProject",
          label: "List the folder with <strong>ls</strong>",
          pattern: "^[^#\\n]*\\bls\\b",
          flags: "im",
          linePattern: "\\bls\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "lsAll",
          label: "Show hidden files with <strong>-a</strong>",
          pattern: "^[^#\\n]*\\bls\\b[^\\n;|&#]*\\s(?:-[a-zA-Z0-9]*[a]|--all\\b)",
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
