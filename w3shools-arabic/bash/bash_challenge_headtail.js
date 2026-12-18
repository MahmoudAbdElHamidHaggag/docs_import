window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "headtail",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>head</code> to keep the first 5 lines of <code class='w3-codespan'>planets.txt</code></li>" +
        "<li style='margin-top:8px'>Pipe that into <code class='w3-codespan'>tail</code> to keep the last 3 of those lines</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print lines 3 to 5 of the file:<br><code class='w3-codespan'>Earth</code><br><code class='w3-codespan'>Mars</code><br><code class='w3-codespan'>Jupiter</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Mercury\\nVenus\\nEarth\\nMars\\nJupiter\\nSaturn\\nUranus\\nNeptune\\n' > planets.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# A scratch folder with a file to work with\n" +
        "cd \"$(mktemp -d)\"\n" +
        "printf 'Mercury\\nVenus\\nEarth\\nMars\\nJupiter\\nSaturn\\nUranus\\nNeptune\\n' > planets.txt\n" +
        "\n" +
        "# Write your Bash code below\n" +
        "head -n 5 planets.txt | tail -n 3\n",
      expectedOutput: "Earth\nMars\nJupiter",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "headFive",
          label: "Keep the first 5 lines with <strong>head</strong>",
          pattern: "^[^#\\n]*\\bhead\\b[^|\\n;#]*\\s(?:-n\\s*[\"']?|--lines=[\"']?|-)5\\b",
          flags: "im",
          linePattern: "\\bhead\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "pipeTail",
          label: "Pipe into <strong>tail</strong> to keep the last 3",
          pattern: "^[^#\\n]*\\bhead\\b[^\\n#]*\\|\\s*tail\\b[^|\\n;#]*\\s(?:-n\\s*[\"']?\\+?|--lines=[\"']?\\+?|-)3\\b",
          flags: "im",
          linePattern: "\\btail\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
