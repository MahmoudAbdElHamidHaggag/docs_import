window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "reset",
      intro:
        "<p style='margin:0 0 8px'>Your last two commits on <code class='w3-codespan'>main</code> have not been pushed. You want to turn them into one commit, keeping all their changes staged.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Move the branch back two commits with <code class='w3-codespan'>git reset</code>, using <code class='w3-codespan'>--soft</code> and <code class='w3-codespan'>HEAD~2</code></li>" +
        "<li style='margin-top:8px'>Commit the staged changes with the message <strong>Add contact form</strong></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git reset --soft HEAD~2\n" +
        "git commit -m \"Add contact form\"\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "resetSoft",
          label: "Move back two commits with <strong>git reset --soft HEAD~2</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+reset\\b(?=[^\\n]*[^\\S\\n]--soft(\\s|$))(?=[^\\n]*[^\\S\\n](HEAD~2|HEAD\\^\\^|HEAD~~)(\\s|$))",
          flags: "m",
          linePattern: "\\bgit\\s+reset\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "commitMsg",
          label: "Commit with the message <strong>Add contact form</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+commit(?![^\\n]*--amend)[^\\S\\n]+(\\S+[^\\S\\n]+)*(-[a-zA-Z]*[m][^\\S\\n]*|--message[= ][^\\S\\n]*)([\"'])Add contact form\\3",
          flags: "m",
          linePattern: "\\bgit\\s+commit\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Reset <strong>before</strong> you commit",
          pattern: "^[^#\\n]*\\bgit\\s+reset\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+commit\\b",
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
