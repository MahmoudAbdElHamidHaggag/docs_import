window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "branch_pull",
      intro:
        "<p style='margin:0 0 8px'>You are on the <code class='w3-codespan'>main</code> branch. A teammate has pushed a new branch called <code class='w3-codespan'>html-skeleton</code> to the remote repository <code class='w3-codespan'>origin</code>, and your local repository does not know about it yet.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Get the latest changes from <code class='w3-codespan'>origin</code>, including the new branch, with <code class='w3-codespan'>git pull</code></li>" +
        "<li style='margin-top:8px'>List all branches, both local and remote</li>" +
        "<li style='margin-top:8px'>Switch to the <code class='w3-codespan'>html-skeleton</code> branch</li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git pull\n" +
        "git branch -a\n" +
        "git checkout html-skeleton\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "pullOrigin",
          label: "Get the latest changes with <strong>git pull</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+pull([^\\S\\n]+(-[v]|--verbose|--all))*([^\\S\\n]+origin([^\\S\\n]+main)?)?[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+pull\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "listAll",
          label: "List all branches with <strong>git branch -a</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+branch(?=[^\\n]*[^\\S\\n](-[a-zA-Z]*[a][a-zA-Z]*|--all)(\\s|$))(?:[^\\S\\n]+(?:-[a-zA-Z]+|--all|--verbose))+[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+branch\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "switchBranch",
          label: "Switch to <strong>html-skeleton</strong> with <strong>git checkout</strong> or <strong>git switch</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+((checkout|switch)[^\\S\\n]+html-skeleton|checkout[^\\S\\n]+-[b][^\\S\\n]+html-skeleton[^\\S\\n]+origin/html-skeleton|checkout[^\\S\\n]+(-[t]|--track)[^\\S\\n]+origin/html-skeleton|switch[^\\S\\n]+(-[t]|--track)[^\\S\\n]+origin/html-skeleton|switch[^\\S\\n]+(-[c]|--create)[^\\S\\n]+html-skeleton[^\\S\\n]+origin/html-skeleton)[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+(checkout|switch)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Pull, <strong>then</strong> list the branches, <strong>then</strong> switch",
          pattern: "^[^#\\n]*\\bgit\\s+pull\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+branch\\b[^\\n]*(-[a-zA-Z]*[a]|--all)[\\s\\S]*^[^#\\n]*\\bgit\\s+(checkout|switch)\\b[^\\n]*html-skeleton",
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
