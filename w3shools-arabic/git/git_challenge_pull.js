window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "pull",
      intro:
        "<p style='margin:0 0 8px'>You are on the <code class='w3-codespan'>main</code> branch. Someone has pushed a new commit to <code class='w3-codespan'>main</code> on the remote repository <code class='w3-codespan'>origin</code>, so your local copy is behind.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Download the new commits from <code class='w3-codespan'>origin</code> with <code class='w3-codespan'>git fetch</code></li>" +
        "<li style='margin-top:8px'>Merge the fetched <code class='w3-codespan'>origin/main</code> into your local <code class='w3-codespan'>main</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git fetch origin\n" +
        "git merge origin/main\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "fetchOrigin",
          label: "Fetch from origin with <strong>git fetch</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+fetch(?:[^\\S\\n]+(?:-v|-q|-p|--verbose|--quiet|--prune|--all))*(?:[^\\S\\n]+origin(?:[^\\S\\n]+main)?)?[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+fetch\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "mergeOrigin",
          label: "Merge <strong>origin/main</strong> into main",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+(merge(?:[^\\S\\n]+--?(?:ff|ff-only|no-edit|verbose|quiet|stat|v|q))*[^\\S\\n]+(?:\"origin/main\"|'origin/main'|origin/main)|pull([^\\S\\n]+origin([^\\S\\n]+main)?)?)[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit\\s+(merge|pull)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Fetch <strong>before</strong> you merge",
          pattern: "^[^#\\n]*\\bgit\\s+fetch\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+(merge|pull)\\b",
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
