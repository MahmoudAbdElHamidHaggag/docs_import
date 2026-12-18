window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rebase",
      intro:
        "<p style='margin:0 0 8px'>Your branch <code class='w3-codespan'>feature</code> was created from an older version of <code class='w3-codespan'>main</code>. You are on <code class='w3-codespan'>main</code> and want the commits of <code class='w3-codespan'>feature</code> replayed on top of the latest <code class='w3-codespan'>main</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Switch to the <code class='w3-codespan'>feature</code> branch</li>" +
        "<li style='margin-top:8px'>Rebase it onto <code class='w3-codespan'>main</code> with <code class='w3-codespan'>git rebase</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git switch feature\n" +
        "git rebase main\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "switchFeature",
          label: "Switch to the <strong>feature</strong> branch",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+(switch|checkout)[^\\S\\n]+(-(?![bBcC][^\\S\\n])\\S+[^\\S\\n]+)*feature(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+(switch|checkout)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "rebaseMain",
          label: "Rebase onto main with <strong>git rebase main</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+rebase[^\\S\\n]+(-\\S+[^\\S\\n]+)*main(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+rebase\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Switch <strong>before</strong> you rebase",
          pattern: "^[^#\\n]*\\bgit\\s+(switch|checkout)\\s+(-\\S+\\s+)*feature\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+rebase\\b",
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
