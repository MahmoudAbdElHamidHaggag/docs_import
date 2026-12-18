window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "tar",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Pack <code class='w3-codespan'>a.txt</code> and <code class='w3-codespan'>b.txt</code> into <code class='w3-codespan'>backup.tar.gz</code> with <code class='w3-codespan'>tar -czf</code></li>" +
        "<li style='margin-top:8px'>Make a folder <code class='w3-codespan'>restore</code> and extract the archive into it with <code class='w3-codespan'>tar -xzf</code> (add <code class='w3-codespan'>-C restore</code>, or <code class='w3-codespan'>cd</code> into the folder first)</li>" +
        "<li style='margin-top:8px'>List the files in <code class='w3-codespan'>restore</code> with <code class='w3-codespan'>ls</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>a.txt</code><br><code class='w3-codespan'>b.txt</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with two files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'first\\n' > a.txt\n" +
        "printf 'second\\n' > b.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with two files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'first\\n' > a.txt\n" +
        "printf 'second\\n' > b.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "tar -czf backup.tar.gz a.txt b.txt\n" +
        "mkdir restore\n" +
        "tar -xzf backup.tar.gz -C restore\n" +
        "ls restore\n",
      expectedOutput: "a.txt\nb.txt",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "tarCreate",
          label: "Create the archive with <strong>tar -czf</strong>",
          pattern: "^[^#\\n]*(?=\\btar\\b)(?=[^\\n|;&#]*(?:\\btar\\s+-?|\\s-)[a-zA-Z]*[c]|[^\\n|;&#]*\\s--create\\b)(?=[^\\n|;&#]*(?:\\btar\\s+-?|\\s-)[a-zA-Z]*[z]|[^\\n|;&#]*\\s--gzip\\b)(?=[^\\n|;&#]*backup\\.tar\\.gz)",
          flags: "m",
          linePattern: "\\btar\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "tarExtract",
          label: "Extract it with <strong>tar -xzf</strong>",
          pattern: "^[^#\\n]*(?=\\btar\\b)(?=[^\\n|;&#]*(?:\\btar\\s+-?|\\s-)[a-zA-Z]*[x]|[^\\n|;&#]*\\s--extract\\b)(?=[^\\n|;&#]*backup\\.tar\\.gz)",
          flags: "m",
          linePattern: "\\btar\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "lsRestore",
          label: "List the folder with <strong>ls</strong>",
          pattern: "^[^#\\n]*\\bls\\b",
          flags: "m",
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
