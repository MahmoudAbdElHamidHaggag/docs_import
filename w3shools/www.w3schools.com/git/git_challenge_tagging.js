window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "tagging",
      intro:
        "<p style='margin:0 0 8px'>You just made the last commit for your first release. The repository has a remote called <code class='w3-codespan'>origin</code>.</p>" +
        "Write the Git commands for these steps, one per line:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an annotated tag <strong>v1.0</strong> with the message <strong>Version 1.0 release</strong></li>" +
        "<li style='margin-top:8px'>Push the tag <strong>v1.0</strong> to <strong>origin</strong></li>" +
        "</ol>",
      starter:
        "# Write your Git commands below, one per line\n" +
        "\n",
      solution:
        "# Write your Git commands below, one per line\n" +
        "git tag -a v1.0 -m \"Version 1.0 release\"\n" +
        "git push origin v1.0\n",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "tagAnnotated",
          label: "Create the annotated tag with <strong>git tag -a</strong> and a message",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+tag(?![^\\n]*[^\\S\\n](-d|--delete)(\\s|$))(?=[^\\n]*[^\\S\\n](?:-[a-zA-Z]*[m][^\\S\\n]*|--message[= ][^\\S\\n]*)([\"'])Version 1\\.0 release\\1)(?=[^\\n]*[^\\S\\n]v1\\.0(?:\\s|$))",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+tag\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pushTag",
          label: "Push the tag with <strong>git push origin v1.0</strong>",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+push[^\\S\\n]+(?:-(?!-?[d])\\S+[^\\S\\n]+)*(?:origin[^\\S\\n]+(?:-(?!-?[d])\\S+[^\\S\\n]+)*(?:tag[^\\S\\n]+v1\\.0|v1\\.0|refs/tags/v1\\.0|--tags)|--tags(?:[^\\S\\n]+origin)?)(?:\\s|$)",
          flags: "m",
          linePattern: "\\bgit[^\\S\\n]+push\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "order",
          label: "Create the tag <strong>before</strong> you push it",
          pattern: "^[^#\\n]*\\bgit[^\\S\\n]+tag\\b[\\s\\S]*^[^#\\n]*\\bgit[^\\S\\n]+push\\b",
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
