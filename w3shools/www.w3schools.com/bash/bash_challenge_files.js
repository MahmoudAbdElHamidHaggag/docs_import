window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "files",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a folder named <code class='w3-codespan'>notes</code> with <code class='w3-codespan'>mkdir</code></li>" +
        "<li style='margin-top:8px'>Create two empty files, <code class='w3-codespan'>todo.txt</code> and <code class='w3-codespan'>ideas.txt</code>, inside the <code class='w3-codespan'>notes</code> folder with <code class='w3-codespan'>touch</code></li>" +
        "<li style='margin-top:8px'>List the files in the <code class='w3-codespan'>notes</code> folder with <code class='w3-codespan'>ls</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>ideas.txt</code><br><code class='w3-codespan'>todo.txt</code></p>",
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
        "mkdir notes\n" +
        "touch notes/todo.txt notes/ideas.txt\n" +
        "ls notes\n",
      expectedOutput: "ideas.txt\ntodo.txt",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "mkdirNotes",
          label: "Create the folder with <strong>mkdir</strong>",
          pattern: "^[^#\\n]*\\bmkdir\\s+(-\\S+\\s+)*[\"']?(\\./)?notes\\b",
          flags: "im",
          linePattern: "\\bmkdir\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "touchFiles",
          label: "Create the files with <strong>touch</strong>",
          pattern: "^[^#\\n]*\\btouch\\s+[^\\n]*\\.txt\\b",
          flags: "im",
          linePattern: "\\btouch\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "lsNotes",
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
