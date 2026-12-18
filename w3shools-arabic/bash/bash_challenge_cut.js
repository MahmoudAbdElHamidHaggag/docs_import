window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "cut",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>cut</code> with <code class='w3-codespan'>-d</code> to split <code class='w3-codespan'>people.csv</code> on commas</li>" +
        "<li style='margin-top:8px'>Select field 1 (the name) and field 3 (the city) with <code class='w3-codespan'>-f</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Liam,Oslo</code><br><code class='w3-codespan'>Emma,Paris</code><br><code class='w3-codespan'>Noah,Rome</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Liam,34,Oslo\\nEmma,28,Paris\\nNoah,41,Rome\\n' > people.csv\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Liam,34,Oslo\\nEmma,28,Paris\\nNoah,41,Rome\\n' > people.csv\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "cut -d',' -f1,3 people.csv\n",
      expectedOutput: "Liam,Oslo\nEmma,Paris\nNoah,Rome",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "cutDelim",
          label: "Split on commas with <strong>cut -d</strong>",
          pattern: "^[^#\\n]*\\bcut\\b[^|\\n;#]*(?:\\s-d\\s*[\"']?,|\\s--delimiter=[\"']?,)",
          flags: "im",
          linePattern: "\\bcut\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "cutFields",
          label: "Select fields 1 and 3 with <strong>-f</strong>",
          pattern: "^[^#\\n]*\\bcut\\b[^|\\n;#]*(?:\\s-f\\s*|\\s--fields=)[\"']?(?:1,3|3,1)\\b",
          flags: "im",
          linePattern: "\\bcut\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
