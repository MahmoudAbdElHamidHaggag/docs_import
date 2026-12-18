window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "history",
      intro:
        "<p style='margin:0 0 8px'>Your repository has a long history written by several people. You want to get an overview, find the work of one author, and look closely at the commit <code class='w3-codespan'>09f4acd</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Show the history with one line per commit using <code class='w3-codespan'>--oneline</code></li>" +
        "<li style='margin-top:8px'>Show only the commits by the author <strong>Alice</strong></li>" +
        "<li style='margin-top:8px'>Show the details of the commit <strong>09f4acd</strong> with <code class='w3-codespan'>git show</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git log --oneline\n" +
        "git log --author=\"Alice\"\n" +
        "git show 09f4acd\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "oneline",
          label: "Show a short history with <strong>git log --oneline</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+log[^\\S\\n]+(?:\\S+[^\\S\\n]+)*--oneline(?:\\s|$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+log\\b[^\\n]*--oneline",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "author",
          label: "Filter by author with <strong>git log --author</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+log[^\\S\\n]+(?:\\S+[^\\S\\n]+)*--author(?:=|[^\\S\\n]+)([\"']?)Alice\\1(?:\\s|$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+log\\b[^\\n]*--author",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "show",
          label: "Show the commit with <strong>git show 09f4acd</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+show[^\\S\\n]+(?:-\\S+[^\\S\\n]+)*09f4acd[0-9a-f]*(?:\\s|$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+show\\b",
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
