window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "stash",
      intro:
        "<p style='margin:0 0 8px'>You are halfway through a homepage redesign in <code class='w3-codespan'>index.html</code> when an urgent fix needs a clean working directory. You want to put your work aside and get it back later.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Stash your changes with the message <strong>WIP: homepage redesign</strong></li>" +
        "<li style='margin-top:8px'>List your stashes</li>" +
        "<li style='margin-top:8px'>Bring the changes back and remove them from the stash list with <code class='w3-codespan'>git stash pop</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git stash push -m \"WIP: homepage redesign\"\n" +
        "git stash list\n" +
        "git stash pop\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "stashMsg",
          label: "Stash with a message using <strong>git stash push -m</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+stash(?:(?:[^\\S\\n]+push)?[^\\S\\n]+(?:-\\S+[^\\S\\n]+)*(?:-[a-zA-Z]*[m][^\\S\\n]*|--message[= ][^\\S\\n]*)([\"'])WIP: homepage redesign\\1|[^\\S\\n]+save[^\\S\\n]+([\"'])WIP: homepage redesign\\2)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+stash[^\\S\\n]+(?:push\\b|-)",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "list",
          label: "List the stashes with <strong>git stash list</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+stash[^\\S\\n]+list\\b",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+stash[^\\S\\n]+list\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pop",
          label: "Get the changes back with <strong>git stash pop</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+stash[^\\S\\n]+pop(?:[^\\S\\n]+(?:--index|-q|--quiet|stash@\\{0\\}|0))*[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+stash[^\\S\\n]+pop\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Stash, then list, then <strong>pop</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+stash(?:[^\\S\\n]+(?:push|save))?[^\\S\\n]+[-\"'][\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+stash[^\\S\\n]+list\\b[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+stash[^\\S\\n]+pop\\b",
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
