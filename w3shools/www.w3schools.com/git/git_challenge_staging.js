window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "staging",
      intro:
        "<p style='margin:0 0 8px'>You edited two committed files, <code class='w3-codespan'>index.html</code> and <code class='w3-codespan'>style.css</code>. You want to stage them, but only the change to index.html is ready for the next commit.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Stage both <code class='w3-codespan'>index.html</code> and <code class='w3-codespan'>style.css</code></li>" +
        "<li style='margin-top:8px'>Unstage <code class='w3-codespan'>style.css</code> with <code class='w3-codespan'>git restore --staged</code></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git add index.html style.css\n" +
        "git restore --staged style.css\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "addIndex",
          label: "Stage <strong>index.html</strong> with <strong>git add</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+add[^\\S\\n]+(\\S+[^\\S\\n]+)*[\"']?(\\./)?(index\\.html|\\*\\.html|\\.|-A|--all|-u|--update)[\"']?(\\s|$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+add\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "addStyle",
          label: "Stage <strong>style.css</strong> with <strong>git add</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+add[^\\S\\n]+(\\S+[^\\S\\n]+)*[\"']?(\\./)?(style\\.css|\\*\\.css|\\.|-A|--all|-u|--update)[\"']?(\\s|$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+add\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "unstage",
          label: "Unstage style.css with <strong>git restore --staged</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+restore[^\\S\\n]+(?:--staged?[^\\S\\n]+(?:--[^\\S\\n]+)?style\\.css|style\\.css[^\\S\\n]+--staged?)[^\\S\\n]*$",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+restore\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Stage <strong>before</strong> you unstage",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+add\\b[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+restore\\b",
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
