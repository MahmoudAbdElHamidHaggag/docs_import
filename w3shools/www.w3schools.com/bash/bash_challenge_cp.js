window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "cp",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Copy the whole <code class='w3-codespan'>photos</code> folder to a new folder named <code class='w3-codespan'>backup</code> with <code class='w3-codespan'>cp</code> and the <code class='w3-codespan'>-r</code> option</li>" +
        "<li style='margin-top:8px'>Inside <code class='w3-codespan'>backup</code>, make a copy of <code class='w3-codespan'>cat.jpg</code> named <code class='w3-codespan'>kitten.jpg</code> with <code class='w3-codespan'>cp</code></li>" +
        "<li style='margin-top:8px'>List the <code class='w3-codespan'>backup</code> folder with <code class='w3-codespan'>ls</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>cat.jpg</code><br><code class='w3-codespan'>dog.jpg</code><br><code class='w3-codespan'>kitten.jpg</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir photos\n" +
        "touch photos/cat.jpg photos/dog.jpg\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "mkdir photos\n" +
        "touch photos/cat.jpg photos/dog.jpg\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "cp -r photos backup\n" +
        "cp backup/cat.jpg backup/kitten.jpg\n" +
        "ls backup\n",
      expectedOutput: "cat.jpg\ndog.jpg\nkitten.jpg",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "cpR",
          label: "Copy the folder with <strong>cp -r</strong>",
          pattern: "^[^#\\n]*\\bcp\\b[^\\n;|&#]*\\s(?:-[a-zA-Z0-9]*[r]|--recursive\\b)",
          flags: "im",
          linePattern: "\\bcp\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "cpFile",
          label: "Copy the file with <strong>cp</strong>",
          pattern: "^[^#\\n]*\\bcp\\b[^\\n;|&#]*\\bcat\\.jpg[\"']?\\s+[^\\n;|&#]*(?:backup|\\$\\{?\\w+\\}?)/kitten\\.jpg\\b|^[^#\\n]*\\bcd\\s+[\"']?(?:\\./)?(?:backup|\\$\\{?\\w+\\}?)(?:[^\\n]*\\n(?:[^\\n]*\\n)*?)?[^#\\n]*?\\bcp\\b[^\\n;|&#]*\\bcat\\.jpg[\"']?\\s+[\"']?(?:\\./)?kitten\\.jpg\\b",
          flags: "im",
          linePattern: "\\bcp\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "lsBackup",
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
