window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "revert",
      intro:
        "<p style='margin:0 0 8px'>The latest commit on <code class='w3-codespan'>main</code>, <code class='w3-codespan'>e56ba1f</code>, broke the page. The branch is shared with your team, so you must undo the commit without rewriting history.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Undo the latest commit with <code class='w3-codespan'>git revert</code>, pointing at <code class='w3-codespan'>HEAD</code> and adding <code class='w3-codespan'>--no-edit</code> to keep the default message</li>" +
        "<li style='margin-top:8px'>Push the result with <code class='w3-codespan'>git push origin main</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git revert HEAD --no-edit\n" +
        "git push origin main\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "revertHead",
          label: "Undo the latest commit with <strong>git revert HEAD --no-edit</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+revert\\b(?=[^\\n]*[^\\S\\n]--no-edit(\\s|$))(?=[^\\n]*[^\\S\\n](HEAD|e56ba1f)(\\s|$))",
          flags: "m",
          linePattern: "\\bgit\\s+revert\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pushMain",
          label: "Push with <strong>git push origin main</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+push[^\\S\\n]+(\\S+[^\\S\\n]+)*origin[^\\S\\n]+main(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+push\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Revert <strong>before</strong> you push",
          pattern: "^[^#\\n]*\\bgit\\s+revert\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+push\\b",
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
