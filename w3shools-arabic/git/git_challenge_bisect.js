window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "bisect",
      intro:
        "<p style='margin:0 0 8px'>The current commit has a bug. Commit <code class='w3-codespan'>a1b2c3d</code> from last week still works. You want Git to help you find the commit that broke it.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Start a bisect session with <code class='w3-codespan'>git bisect start</code></li>" +
        "<li style='margin-top:8px'>Mark the current commit as bad</li>" +
        "<li style='margin-top:8px'>Mark commit <code class='w3-codespan'>a1b2c3d</code> as good</li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git bisect start\n" +
        "git bisect bad\n" +
        "git bisect good a1b2c3d\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "start",
          label: "Start with <strong>git bisect start</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+bisect[^\\S\\n]+start(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+bisect\\s+start\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "bad",
          label: "Mark the current commit with <strong>git bisect bad</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+bisect[^\\S\\n]+(bad|new)([^\\S\\n]+(HEAD|@))?[ \\t\\r]*$",
          flags: "m",
          linePattern: "\\bgit\\s+bisect\\s+bad\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "good",
          label: "Mark the old commit with <strong>git bisect good a1b2c3d</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+bisect[^\\S\\n]+(good|old)[^\\S\\n]+a1b2c3d(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+bisect\\s+good\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Start the session <strong>before</strong> you mark commits",
          pattern: "^[^#\\n]*\\bgit\\s+bisect\\s+start\\b(?=[\\s\\S]*^[^#\\n]*\\bgit\\s+bisect\\s+(bad|new)\\b)(?=[\\s\\S]*^[^#\\n]*\\bgit\\s+bisect\\s+(good|old)\\b)",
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
