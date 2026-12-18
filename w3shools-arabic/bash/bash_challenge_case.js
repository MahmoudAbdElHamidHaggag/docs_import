window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "case",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>case</code> statement that checks <code class='w3-codespan'>$day</code>, and end it with <code class='w3-codespan'>esac</code></li>" +
        "<li style='margin-top:8px'>For <code class='w3-codespan'>Sat</code> or <code class='w3-codespan'>Sun</code>, print <code class='w3-codespan'>Weekend</code> (list both patterns with <code class='w3-codespan'>|</code>)</li>" +
        "<li style='margin-top:8px'>For any other value, print <code class='w3-codespan'>Weekday</code> (use the <code class='w3-codespan'>*)</code> pattern)</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Weekend</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# The day to check\n" +
        "day=\"Sat\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# The day to check\n" +
        "day=\"Sat\"\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n" +
        "case $day in\n" +
        "  Sat|Sun)\n" +
        "    echo \"Weekend\"\n" +
        "    ;;\n" +
        "  *)\n" +
        "    echo \"Weekday\"\n" +
        "    ;;\n" +
        "esac\n",
      expectedOutput: "Weekend",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "caseDay",
          label: "Write a <strong>case</strong> on <strong>$day</strong>",
          pattern: "^[^#\\n]*\\bcase\\s+[\"']?\\$\\{?day\\}?[\"']?\\s+in\\b",
          flags: "im",
          linePattern: "\\bcase\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "satSun",
          label: "Match <strong>Sat|Sun</strong> in one pattern",
          pattern: "^[^#\\n]*\\(?\\s*[\"']?(?:\\[Ss\\]|S)(?:[a][t]|[u][n])\\w*[\"']?(?:\\s*\\|\\s*[\"'\\[\\]\\w]+)*\\s*\\|\\s*[\"']?(?:\\[Ss\\]|S)(?:[a][t]|[u][n])\\w*[\"']?(?:\\s*\\|\\s*[\"'\\[\\]\\w]+)*\\s*\\)",
          flags: "im",
          linePattern: "\\|",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "starPattern",
          label: "Use the <strong>*)</strong> pattern",
          pattern: "^[^#\\n]*(^|[\\s(;])\\*\\s*\\)",
          flags: "im",
          linePattern: "\\*\\s*\\)",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
