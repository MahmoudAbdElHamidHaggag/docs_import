window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "diff",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>diff</code> to compare <code class='w3-codespan'>old.txt</code> (first) with <code class='w3-codespan'>new.txt</code> (second)</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print that line 2 changed:<br><code class='w3-codespan'>2c2</code><br><code class='w3-codespan'>&lt; banana</code><br><code class='w3-codespan'>---</code><br><code class='w3-codespan'>&gt; blueberry</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with two files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'apple\\nbanana\\ncherry\\n' > old.txt\n" +
        "printf 'apple\\nblueberry\\ncherry\\n' > new.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with two files to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'apple\\nbanana\\ncherry\\n' > old.txt\n" +
        "printf 'apple\\nblueberry\\ncherry\\n' > new.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "diff old.txt new.txt\n",
      expectedOutput: "2c2\n< banana\n---\n> blueberry",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "diffFiles",
          label: "Compare <strong>old.txt</strong> with <strong>new.txt</strong> using <strong>diff</strong>",
          pattern: "^[^#\\n]*\\bdiff\\b[^|\\n;#]*\\bold\\.txt\\b[^|\\n;#]*\\bnew\\.txt\\b",
          flags: "im",
          linePattern: "\\bdiff\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
