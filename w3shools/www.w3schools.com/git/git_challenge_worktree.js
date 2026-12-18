window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "worktree",
      intro:
        "<p style='margin:0 0 8px'>You are busy on <code class='w3-codespan'>main</code> and need to fix a bug on the existing branch <code class='w3-codespan'>hotfix</code> without switching branches. You want <code class='w3-codespan'>hotfix</code> in a second folder, <code class='w3-codespan'>../project-hotfix</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create the folder <code class='w3-codespan'>../project-hotfix</code> with the <code class='w3-codespan'>hotfix</code> branch checked out, using <code class='w3-codespan'>git worktree add</code></li>" +
        "<li style='margin-top:8px'>Show all worktrees with <code class='w3-codespan'>git worktree list</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git worktree add ../project-hotfix hotfix\n" +
        "git worktree list\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "add",
          label: "Create the worktree with <strong>git worktree add ../project-hotfix hotfix</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+worktree[^\\S\\n]+add\\b(?![^\\n]*[^\\S\\n]-[bB][^\\S\\n])[^\\S\\n]+(-\\S+[^\\S\\n]+)*([\"']?)\\.\\.[/\\\\]project-hotfix/?\\2[^\\S\\n]+([\"']?)hotfix\\3(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+worktree\\s+add\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "list",
          label: "Show the worktrees with <strong>git worktree list</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+worktree[^\\S\\n]+list(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+worktree\\s+list\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Add the worktree <strong>before</strong> you list them",
          pattern: "^[^#\\n]*\\bgit\\s+worktree\\s+add\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+worktree\\s+list\\b",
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
