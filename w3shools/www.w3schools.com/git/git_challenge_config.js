window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "config",
      intro:
        "<p style='margin:0 0 8px'>You just installed Git. Before your first commit, Git needs to know who you are, on every project on this computer.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set your user name <strong>globally</strong> to <strong>Ann Lee</strong></li>" +
        "<li style='margin-top:8px'>Set your email <strong>globally</strong> to <strong>ann@example.com</strong></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git config --global user.name \"Ann Lee\"\n" +
        "git config --global user.email \"ann@example.com\"\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "userName",
          label: "Set the global user name with <strong>git config --global user.name</strong>",
          pattern: "(?:^[^#\\n]*\\bgit[^\\S\\n]+config(?:[^\\S\\n]+set)?[^\\S\\n]+(?=(?:--\\S+[^\\S\\n]+)*--global[^\\S\\n])(?:(?:--global|--replace-all)[^\\S\\n]+)+[uU][sS][eE][rR]\\.[nN][aA][mM][eE][^\\S\\n]+(?:\"Ann Lee\"|'Ann Lee')[^\\S\\n]*$)|(?:^[^#\\n]*\\bgit[^\\S\\n]+config(?:[^\\S\\n]+set)?[^\\S\\n]+[uU][sS][eE][rR]\\.[nN][aA][mM][eE][^\\S\\n]+(?:\"Ann Lee\"|'Ann Lee')[^\\S\\n]+--global[^\\S\\n]*$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+config\\b[^\\n]*user\\.name",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "userEmail",
          label: "Set the global email with <strong>git config --global user.email</strong>",
          pattern: "(?:^[^#\\n]*\\bgit[^\\S\\n]+config(?:[^\\S\\n]+set)?[^\\S\\n]+(?=(?:--\\S+[^\\S\\n]+)*--global[^\\S\\n])(?:(?:--global|--replace-all)[^\\S\\n]+)+[uU][sS][eE][rR]\\.[eE][mM][aA][iI][lL][^\\S\\n]+(?:\"ann@example\\.com\"|'ann@example\\.com'|ann@example\\.com)[^\\S\\n]*$)|(?:^[^#\\n]*\\bgit[^\\S\\n]+config(?:[^\\S\\n]+set)?[^\\S\\n]+[uU][sS][eE][rR]\\.[eE][mM][aA][iI][lL][^\\S\\n]+(?:\"ann@example\\.com\"|'ann@example\\.com'|ann@example\\.com)[^\\S\\n]+--global[^\\S\\n]*$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+config\\b[^\\n]*user\\.email",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#+\\s*git\\s+[a-z]", flags: "m", msg: "A line that starts with <code class='w3-codespan'>#</code> is a comment. Remove the <code class='w3-codespan'>#</code> to run the command." },
        { pattern: "^\\s*(add|commit|push|pull|branch|merge|checkout|switch|stash|tag|reset|revert|rebase|clone|fetch|init|status|log)\\b", flags: "im", msg: "Git commands start with <code class='w3-codespan'>git</code>, for example <code class='w3-codespan'>git add</code>." }
      ]
    }
  ]
};
