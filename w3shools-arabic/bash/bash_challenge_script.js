window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "script",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Give the script <code class='w3-codespan'>greet.sh</code> execute permission with <code class='w3-codespan'>chmod +x</code></li>" +
        "<li style='margin-top:8px'>Show the change with <code class='w3-codespan'>stat -c '%A' greet.sh</code></li>" +
        "<li style='margin-top:8px'>Run the script with <code class='w3-codespan'>bash greet.sh</code> (on your own computer <code class='w3-codespan'>./greet.sh</code> works too, but this practice runner cannot start files directly)</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>-rwxr-xr-x</code><br><code class='w3-codespan'>Hello, World!</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# New files get the usual rw-r--r-- permissions\n" +
        "umask 022\n" +
        "# A scratch folder with a script file\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf '#!/bin/bash\\nname=\"World\"\\necho \"Hello, $name!\"\\n' > greet.sh\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# New files get the usual rw-r--r-- permissions\n" +
        "umask 022\n" +
        "# A scratch folder with a script file\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf '#!/bin/bash\\nname=\"World\"\\necho \"Hello, $name!\"\\n' > greet.sh\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "chmod +x greet.sh\n" +
        "stat -c '%A' greet.sh\n" +
        "bash greet.sh\n",
      expectedOutput: "-rwxr-xr-x\nHello, World!",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "chmodX",
          label: "Make it executable with <strong>chmod +x</strong>",
          pattern: "^[^#\\n]*\\bchmod\\s+(?:-[a-uw-zA-UW-Z]+\\s+)*(?:(?:a|ugo|uog|gou|guo|ogu|oug)?\\+[r]*[x][r]*|0?755)\\s+(?:--\\s+)?[\"']?(?:(?:\\./)?greet\\.sh\\b|\\$\\{?\\w+)",
          flags: "im",
          linePattern: "\\bchmod\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "statMode",
          label: "Show the mode with <strong>stat -c '%A'</strong>",
          pattern: "^[^#\\n]*\\bchmod\\b(?:[^\\n]*\\n)*?[^#\\n]*\\bstat\\b(?=[^\\n|;]*(?:\\s-c\\s*|\\s--format=)[\"']?%A\\b)(?=[^\\n|;]*\\s[\"']?(?:(?:\\./)?greet\\.sh\\b|\\$\\{?\\w+))",
          flags: "m",
          linePattern: "\\bstat\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "runBash",
          label: "Run it with <strong>bash greet.sh</strong>",
          pattern: "^[^#\\n]*\\bbash\\s+(?:--\\s+)?[\"']?(?:(?:\\$\\{?\\w+\\}?/)?(?:\\./)?greet\\.sh[\"']?(?:\\s|;|&|$)|\\$\\{?\\w+)",
          flags: "im",
          linePattern: "\\bbash\\s",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
