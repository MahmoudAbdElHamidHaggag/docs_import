window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "sort",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>sort</code> with <code class='w3-codespan'>-t</code> and <code class='w3-codespan'>-k</code> to sort <code class='w3-codespan'>scores.csv</code> by the second comma-separated field (the score)</li>" +
        "<li style='margin-top:8px'>Compare the scores as numbers with <code class='w3-codespan'>-n</code></li>" +
        "<li style='margin-top:8px'>Put the highest score first with <code class='w3-codespan'>-r</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Zoe,100</code><br><code class='w3-codespan'>Ava,85</code><br><code class='w3-codespan'>Mia,72</code><br><code class='w3-codespan'>Leo,9</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Mia,72\\nLeo,9\\nAva,85\\nZoe,100\\n' > scores.csv\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Mia,72\\nLeo,9\\nAva,85\\nZoe,100\\n' > scores.csv\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "sort -t ',' -k2 -n -r scores.csv\n",
      expectedOutput: "Zoe,100\nAva,85\nMia,72\nLeo,9",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "sortKey",
          label: "Sort on field 2 with <strong>-t</strong> and <strong>-k</strong>",
          pattern: "^[^#\\n]*\\bsort\\b(?=[^|\\n;#]*(?:\\s-[a-zA-Z]*[t]\\s*[\"']?,|\\s--field-separator=[\"']?,))(?=[^|\\n;#]*(?:\\s-[a-zA-Z]*[k]\\s*[\"']?2(?![0-9])|\\s--key=[\"']?2(?![0-9])))",
          flags: "im",
          linePattern: "\\bsort\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "sortNumeric",
          label: "Sort numbers with <strong>-n</strong>",
          pattern: "^[^#\\n]*\\bsort\\b[^|\\n;#]*(?:\\s-[a-zA-Z]*[n]|\\s--numeric-sort\\b|\\s-k\\s*[\"']?2(?:,2)?[a-zA-Z]*[n])",
          flags: "im",
          linePattern: "\\bsort\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "sortReverse",
          label: "Highest first with <strong>-r</strong>",
          pattern: "^[^#\\n]*\\bsort\\b[^|\\n;#]*(?:\\s-[a-zA-Z]*[r]|\\s--reverse\\b|\\s-k\\s*[\"']?2(?:,2)?[a-zA-Z]*[r])",
          flags: "im",
          linePattern: "\\bsort\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
