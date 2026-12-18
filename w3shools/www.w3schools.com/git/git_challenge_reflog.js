window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "reflog",
      intro:
        "<p style='margin:0 0 8px'>You ran <code class='w3-codespan'>git reset --hard</code> by mistake and lost your latest commit. In the reflog, the state before the reset is <code class='w3-codespan'>HEAD@{1}</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Show the reflog with <code class='w3-codespan'>git reflog</code></li>" +
        "<li style='margin-top:8px'>Go back to that state with <code class='w3-codespan'>git reset --hard</code> and <code class='w3-codespan'>HEAD@{1}</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git reflog\n" +
        "git reset --hard HEAD@{1}\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "showReflog",
          label: "Show the reflog with <strong>git reflog</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+reflog(?![^\\S\\n]+(expire|delete|exists))(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+reflog\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "resetHard",
          label: "Go back with <strong>git reset --hard HEAD@{1}</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+reset\\b(?=[^\\n]*[^\\S\\n]--hard(\\s|$))(?=[^\\n]*[^\\S\\n]([\"']?)HEAD@\\{1\\}\\2(\\s|$))",
          flags: "m",
          linePattern: "\\bgit\\s+reset\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Look at the reflog <strong>before</strong> you reset",
          pattern: "^[^#\\n]*\\bgit\\s+reflog\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+reset\\b",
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
