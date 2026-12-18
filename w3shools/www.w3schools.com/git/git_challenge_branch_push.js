window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "branch_push",
      intro:
        "<p style='margin:0 0 8px'>You are on <code class='w3-codespan'>main</code> and have edited and staged <code class='w3-codespan'>README.md</code>, but the change belongs on a new branch called <code class='w3-codespan'>update-readme</code>. That branch does not exist on the remote repository <code class='w3-codespan'>origin</code> yet.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create and switch to a new branch called <code class='w3-codespan'>update-readme</code></li>" +
        "<li style='margin-top:8px'>Commit the staged change with the message <strong>Update readme</strong></li>" +
        "<li style='margin-top:8px'>Push the <code class='w3-codespan'>update-readme</code> branch to <code class='w3-codespan'>origin</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git checkout -b update-readme\n" +
        "git commit -m \"Update readme\"\n" +
        "git push origin update-readme\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "newBranch",
          label: "Create and switch to <strong>update-readme</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+(checkout[^\\S\\n]+-[b]|switch[^\\S\\n]+(-[c]|--create))[^\\S\\n]+update-readme[^\\S\\n]*$|^[^#\\n]*\\bgit[^\\S\\n]+branch[^\\S\\n]+update-readme[^\\S\\n]*$[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+(checkout|switch)[^\\S\\n]+update-readme[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+(checkout|switch|branch)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "commitMsg",
          label: "Commit with the message <strong>Update readme</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+commit[^\\S\\n]+(\\S+[^\\S\\n]+)*(-[a-zA-Z]*[m][^\\S\\n]*|--message[= ][^\\S\\n]*)([\"'])Update readme\\3",
          flags: "m",
          linePattern: "\\bgit\\s+commit\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pushBranch",
          label: "Push the branch with <strong>git push origin update-readme</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+push[^\\S\\n]+((-[uv]|--set-upstream|--verbose)[^\\S\\n]+)*origin[^\\S\\n]+(update-readme|HEAD)(:update-readme)?([^\\S\\n]+(-[uv]|--set-upstream|--verbose))*[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+push\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Create the branch, <strong>then</strong> commit, <strong>then</strong> push",
          pattern: "^[^#\\n]*\\bgit\\s+(checkout|switch|branch)\\b[^\\n]*\\bupdate-readme\\s*$[\\s\\S]*^[^#\\n]*\\bgit\\s+commit\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+push\\b",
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
