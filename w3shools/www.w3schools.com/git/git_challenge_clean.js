window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "clean",
      intro:
        "<p style='margin:0 0 8px'>A build left untracked files and an untracked folder <code class='w3-codespan'>tmp/</code> in your working directory. You want to delete them all, but check the list first.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Preview what would be removed with <code class='w3-codespan'>git clean</code>, using <code class='w3-codespan'>-n</code> and <code class='w3-codespan'>-d</code> so folders are included</li>" +
        "<li style='margin-top:8px'>Delete the files and folders with <code class='w3-codespan'>git clean</code>, using <code class='w3-codespan'>-f</code> and <code class='w3-codespan'>-d</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git clean -nd\n" +
        "git clean -fd\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "preview",
          label: "Preview with <strong>git clean -nd</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+clean\\b(?=[^\\n]*[^\\S\\n](-[a-zA-Z]*[n]|--dry-run))(?=[^\\n]*[^\\S\\n]-[a-zA-Z]*[d])",
          flags: "m",
          linePattern: "\\bgit\\s+clean\\b[^\\n]*\\s(-[a-zA-Z]*[n]|--dry-run)",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "delete",
          label: "Delete with <strong>git clean -fd</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+clean\\b(?![^\\n]*[^\\S\\n]-[a-zA-Z]*[xX])(?![^\\n]*[^\\S\\n](-[a-zA-Z]*[n]|--dry-run))(?=[^\\n]*[^\\S\\n](-[a-zA-Z]*[f]|--force))(?=[^\\n]*[^\\S\\n]-[a-zA-Z]*[d])",
          flags: "m",
          linePattern: "\\bgit\\s+clean\\b(?![^\\n]*\\s(-[a-zA-Z]*[n]|--dry-run))",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Preview <strong>before</strong> you delete",
          pattern: "^[^#\\n]*\\bgit\\s+clean\\b[^\\n]*\\s(-[a-zA-Z]*[n]|--dry-run)[\\s\\S]*^[^#\\n]*\\bgit\\s+clean\\b(?![^\\n]*\\s(-[a-zA-Z]*[n]|--dry-run))[^\\n]*\\s(-[a-zA-Z]*[f]|--force)",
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
