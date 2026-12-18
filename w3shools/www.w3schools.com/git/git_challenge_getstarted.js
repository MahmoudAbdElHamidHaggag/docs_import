window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "getstarted",
      intro:
        "<p style='margin:0 0 8px'>You are inside a new, empty folder called <code class='w3-codespan'>myproject</code>. Git is installed and already knows your global user name.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Turn the folder into a Git repository with <code class='w3-codespan'>git init</code></li>" +
        "<li style='margin-top:8px'>Set the user name <strong>for this project only</strong> to <strong>Ann Lee</strong></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git init\n" +
        "git config user.name \"Ann Lee\"\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "init",
          label: "Create the repository with <strong>git init</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+init(?:[^\\S\\n]+(?:-b|--initial-branch)[^\\S\\n]+\\S+|[^\\S\\n]+--initial-branch=\\S+|[^\\S\\n]+-q|[^\\S\\n]+--quiet|[^\\S\\n]+\\.)*[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+init\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "localName",
          label: "Set the project user name with <strong>git config user.name</strong> (no --global)",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+config(?:[^\\S\\n]+set)?[^\\S\\n]+(?:--local[^\\S\\n]+)?user\\.name[^\\S\\n]+(?:\"Ann Lee\"|'Ann Lee')(?:[^\\S\\n]+--local)?[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+config\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Run <strong>git init</strong> before you set the project user name",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+init\\b[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+config\\b",
          flags: "m"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#+\\s*git\\s+[a-z]", flags: "m", msg: "A line that starts with <code class='w3-codespan'>#</code> is a comment. Remove the <code class='w3-codespan'>#</code> to run the command." },
        { pattern: "^\\s*(add|commit|push|pull|branch|merge|checkout|switch|stash|tag|reset|revert|rebase|clone|fetch|init|status|log)\\b", flags: "im", msg: "Git commands start with <code class='w3-codespan'>git</code>, for example <code class='w3-codespan'>git add</code>." }
      ]
    }
  ]
};
