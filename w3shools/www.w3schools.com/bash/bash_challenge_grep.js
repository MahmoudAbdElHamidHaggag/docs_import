window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "grep",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>grep</code> to print the lines of <code class='w3-codespan'>log.txt</code> that contain <strong>error</strong></li>" +
        "<li style='margin-top:8px'>Add <code class='w3-codespan'>-i</code> so the search ignores upper and lower case</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>ERROR disk full</code><br><code class='w3-codespan'>error timeout</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'INFO server started\\nERROR disk full\\nINFO user login\\nerror timeout\\nWARN low memory\\n' > log.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'INFO server started\\nERROR disk full\\nINFO user login\\nerror timeout\\nWARN low memory\\n' > log.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "grep -i 'error' log.txt\n",
      expectedOutput: "ERROR disk full\nerror timeout",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "grepError",
          label: "Search for <strong>error</strong> with <strong>grep</strong>",
          pattern: "^[^#\\n]*\\bgrep\\b[^|\\n;#]*\\berror\\b",
          flags: "im",
          linePattern: "\\bgrep\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "grepIgnoreCase",
          label: "Ignore case with <strong>-i</strong>",
          pattern: "^[^#\\n]*\\bgrep\\b[^|\\n;#]*\\s(?:-[a-zA-Z]*[i]|--ignore-case\\b)",
          flags: "im",
          linePattern: "\\bgrep\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
