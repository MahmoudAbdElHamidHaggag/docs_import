window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "cherrypick",
      intro:
        "<p style='margin:0 0 8px'>On the branch <code class='w3-codespan'>feature</code>, commit <code class='w3-codespan'>abc1234</code> fixes a typo. You want that one fix on <code class='w3-codespan'>main</code> too, without merging the rest of <code class='w3-codespan'>feature</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Switch to the <code class='w3-codespan'>main</code> branch</li>" +
        "<li style='margin-top:8px'>Copy commit <code class='w3-codespan'>abc1234</code> onto it with <code class='w3-codespan'>git cherry-pick</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git switch main\n" +
        "git cherry-pick abc1234\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "switchMain",
          label: "Switch to the <strong>main</strong> branch",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+(switch|checkout)[^\\S\\n]+(-(?![bBcC][^\\S\\n])\\S+[^\\S\\n]+)*main(\\s|$)",
          flags: "m",
          linePattern: "\\bgit\\s+(switch|checkout)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pick",
          label: "Copy the commit with <strong>git cherry-pick abc1234</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+cherry-pick\\b(?![^\\n]*[^\\S\\n](-n|--no-commit|--abort|--continue|--skip|--quit)(\\s|$))(?=[^\\n]*[^\\S\\n]abc1234(\\s|$))",
          flags: "m",
          linePattern: "\\bgit\\s+cherry-pick\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Switch <strong>before</strong> you cherry-pick",
          pattern: "^[^#\\n]*\\bgit\\s+(switch|checkout)\\s+(-\\S+\\s+)*main\\b[\\s\\S]*^[^#\\n]*\\bgit\\s+cherry-pick\\b",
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
