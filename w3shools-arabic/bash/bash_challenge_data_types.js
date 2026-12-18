window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "data_types",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an associative array <code class='w3-codespan'>capitals</code> with <code class='w3-codespan'>declare -A</code></li>" +
        "<li style='margin-top:8px'>Store <strong>Paris</strong> under the key <code class='w3-codespan'>France</code> and <strong>Tokyo</strong> under the key <code class='w3-codespan'>Japan</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>Paris and Tokyo</code> with one <code class='w3-codespan'>echo</code> that reads both values from the array</li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The script should print:<br><code class='w3-codespan'>Paris and Tokyo</code></p>",
      starter:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "\n",
      solution:
        "#!/bin/bash\n" +
        "# Write your Bash code below\n" +
        "declare -A capitals\n" +
        "capitals[France]=\"Paris\"\n" +
        "capitals[Japan]=\"Tokyo\"\n" +
        "echo \"${capitals[France]} and ${capitals[Japan]}\"\n",
      expectedOutput: "Paris and Tokyo",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "declareA",
          label: "Create the array with <strong>declare -A</strong>",
          pattern: "^[^#\\n]*\\bdeclare\\s+-A\\s+capitals\\b",
          flags: "m",
          linePattern: "\\bdeclare\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "setKeys",
          label: "Set the keys <strong>France</strong> and <strong>Japan</strong>",
          pattern: "^(?=[\\s\\S]*^[^#\\n]*\\[[\"']?(?:France|\\$\\{?\\w+\\}?)[\"']?\\]=[\"']?Paris\\b)(?=[\\s\\S]*^[^#\\n]*\\[[\"']?(?:Japan|\\$\\{?\\w+\\}?)[\"']?\\]=[\"']?Tokyo\\b)",
          flags: "m",
          linePattern: "\\[[\"']?(?:France|Japan)[\"']?\\]=",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "echoValues",
          label: "Print both values with <strong>echo</strong> and <strong>${capitals[...]}</strong>",
          pattern: "^[^#\\n]*\\becho\\b(?=(?:[^\\n]*?\\$\\{capitals\\[[\"']?(?:France|Japan|\\$\\{?\\w+\\}?)[\"']?\\]\\}){2})",
          flags: "m",
          linePattern: "\\becho\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*#(?!!)\\s*(echo|printf)\\b", flags: "im", msg: "Your code looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
