window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "diff",
      intro:
        "<p style='margin:0 0 8px'>You changed <code class='w3-codespan'>index.html</code> and <code class='w3-codespan'>style.css</code>, then staged only style.css with <code class='w3-codespan'>git add</code>. Before you commit, you want to review your work.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Show the changes you have <strong>not</strong> staged yet</li>" +
        "<li style='margin-top:8px'>Show the changes that are <strong>staged</strong> for the next commit</li>" +
        "<li style='margin-top:8px'>Compare the commit before the last one (<strong>HEAD~1</strong>) with the last commit (<strong>HEAD</strong>)</li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git diff\n" +
        "git diff --staged\n" +
        "git diff HEAD~1 HEAD\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "unstaged",
          label: "Show unstaged changes with <strong>git diff</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+diff(?:[^\\S\\n]+-(?!-(?:staged|cached))\\S+)*(?:[^\\S\\n]+(?:--[^\\S\\n]+)?index\\.html)?[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+diff[^\\S\\n]*$",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "staged",
          label: "Show staged changes with <strong>git diff --staged</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+diff[^\\S\\n]+(?:\\S+[^\\S\\n]+)*--(?:staged|cached)(?:\\s|$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+diff\\b[^\\n]*--(?:staged|cached)",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "commits",
          label: "Compare two commits with <strong>git diff HEAD~1 HEAD</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+diff[^\\S\\n]+(?:-\\S+[^\\S\\n]+)*HEAD(?:~1?|\\^)(?:[^\\S\\n]+|\\.\\.)HEAD(?:\\s|$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+diff\\b[^\\n]*HEAD",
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
