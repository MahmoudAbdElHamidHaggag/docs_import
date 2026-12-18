window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "trap",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Define a function <code class='w3-codespan'>cleanup</code> that prints <code class='w3-codespan'>Cleaning up</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>trap</code> to run <code class='w3-codespan'>cleanup</code> when the script ends (<code class='w3-codespan'>EXIT</code>)</li>" +
        "<li style='margin-top:8px'>Then print <code class='w3-codespan'>Working...</code> (do not call <code class='w3-codespan'>cleanup</code> yourself)</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Working...</code><br><code class='w3-codespan'>Cleaning up</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "cleanup() {\n" +
        "  echo \"Cleaning up\"\n" +
        "}\n" +
        "trap cleanup EXIT\n" +
        "echo \"Working...\"\n",
      expectedOutput: "Working...\nCleaning up",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "cleanupFunc",
          label: "Define the function <strong>cleanup</strong>",
          pattern: "^[^#\\n]*(\\bfunction\\s+cleanup\\b|\\bcleanup\\s*\\(\\s*\\))",
          flags: "im",
          linePattern: "(\\bfunction\\s+cleanup\\b|\\bcleanup\\s*\\(\\s*\\))",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "trapExit",
          label: "Run <strong>cleanup</strong> with <strong>trap ... EXIT</strong>",
          pattern: "^[^#\\n]*\\btrap\\s+[\"']?cleanup[\"']?\\s+([A-Z]+\\s+)*(EXIT|0)\\b",
          flags: "im",
          linePattern: "\\btrap\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
