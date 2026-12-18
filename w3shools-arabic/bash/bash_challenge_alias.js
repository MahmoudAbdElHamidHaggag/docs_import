window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "alias",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an alias <code class='w3-codespan'>say</code> that runs <code class='w3-codespan'>echo You said:</code></li>" +
        "<li style='margin-top:8px'>On a new line, use it: <code class='w3-codespan'>say hello</code></li>" +
        "<li style='margin-top:8px'>Remove the alias at the end with <code class='w3-codespan'>unalias</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>You said: hello</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Scripts ignore aliases unless this option is on\n" +
        "shopt -s expand_aliases\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Scripts ignore aliases unless this option is on\n" +
        "shopt -s expand_aliases\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "alias say='echo You said:'\n" +
        "say hello\n" +
        "unalias say\n",
      expectedOutput: "You said: hello",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "aliasSay",
          label: "Create the <strong>alias</strong> say",
          pattern: "^[^#\\n]*\\balias\\s+say=[\"']?echo\\b",
          flags: "im",
          linePattern: "\\balias\\s+say=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "useSay",
          label: "Use <strong>say hello</strong>",
          pattern: "^(?:[^#\\n]*[;&|]\\s*|\\s*)say\\s+[\"']?hello\\b",
          flags: "im",
          linePattern: "^(?:[^#\\n]*[;&|]\\s*|\\s*)say\\s",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "unalias",
          label: "Remove it with <strong>unalias</strong>",
          pattern: "^[^#\\n]*\\bunalias\\s+(?:-[a]\\b|[\"']?say\\b)",
          flags: "im",
          linePattern: "\\bunalias\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
