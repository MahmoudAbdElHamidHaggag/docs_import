window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "getstarted",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Run the script <code class='w3-codespan'>hello.sh</code> with the <code class='w3-codespan'>bash</code> command</li>" +
        "<li style='margin-top:8px'>After it, print <code class='w3-codespan'>Goodbye!</code> with <code class='w3-codespan'>echo</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Hello, Bash!</code><br><code class='w3-codespan'>Goodbye!</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a script to run\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf '#!/bin/bash\\necho \"Hello, Bash!\"\\n' > hello.sh\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a script to run\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf '#!/bin/bash\\necho \"Hello, Bash!\"\\n' > hello.sh\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "bash hello.sh\n" +
        "echo \"Goodbye!\"\n",
      expectedOutput: "Hello, Bash!\nGoodbye!",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "runBash",
          label: "Run the script with <strong>bash hello.sh</strong>",
          pattern: "^[^#\\n]*\\bbash\\s+(?:--\\s+)?[\"']?(?:(?:\\$\\{?\\w+\\}?/)?(?:\\./)?hello\\.sh[\"']?(?:\\s|;|&|$)|\\$\\{?\\w+)",
          flags: "im",
          linePattern: "\\bbash\\s",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoBye",
          label: "Print with <strong>echo</strong>",
          pattern: "^[^#\\n]*\\becho\\b",
          flags: "im",
          linePattern: "\\becho\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
