window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "sets_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a set called <code class='w3-codespan'>colors</code> with the values <strong>\"red\"</strong>, <strong>\"green\"</strong>, <strong>\"blue\"</strong></li>" +
        "<li style='margin-top:8px'>Print the set</li>" +
        "<li style='margin-top:8px'>Add <strong>\"yellow\"</strong> to the set using <code class='w3-codespan'>add()</code></li>" +
        "<li style='margin-top:8px'>Remove <strong>\"green\"</strong> from the set using <code class='w3-codespan'>discard()</code></li>" +
        "<li style='margin-top:8px'>Print the number of items using <code class='w3-codespan'>len()</code></li>" +
        "</ol>",
      starter:
        "# Create the set\n" +
        "\n" +
        "# Print the set\n" +
        "\n" +
        "# Add \"yellow\"\n" +
        "\n" +
        "# Remove \"green\"\n" +
        "\n" +
        "# Print the number of items\n" +
        "\n",
      solution:
        "# Create the set\n" +
        "colors = {\"red\", \"green\", \"blue\"}\n" +
        "\n" +
        "# Print the set\n" +
        "print(colors)\n" +
        "\n" +
        "# Add \"yellow\"\n" +
        "colors.add(\"yellow\")\n" +
        "\n" +
        "# Remove \"green\"\n" +
        "colors.discard(\"green\")\n" +
        "\n" +
        "# Print the number of items\n" +
        "print(len(colors))\n",
      requirements: [
        { type: "regex", id: "hasSet", label: "Create set <code class=\"w3-codespan\">colors</code>", pattern: "^[^#\\n]*colors\\s*=\\s*\\{(?=.*[\"']red[\"'])(?=.*[\"']green[\"'])(?=.*[\"']blue[\"']).*\\}", flags: "m", linePattern: "colors\\s*=\\s*\\{", lineFlags: "" },
        { type: "regex", id: "hasPrintSet", label: "Print the set", pattern: "^[^#\\n]*colors\\s*=\\s*\\{[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*colors\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*colors\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasAdd", label: "Add <strong>\"yellow\"</strong> using <code class=\"w3-codespan\">add()</code>", pattern: "^[^#\\n]*colors\\.add\\s*\\(\\s*[\"']yellow[\"']\\s*\\)", flags: "m", linePattern: "colors\\.add\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasDiscard", label: "Remove <strong>\"green\"</strong> using <code class=\"w3-codespan\">discard()</code>", pattern: "^[^#\\n]*colors\\.discard\\s*\\(\\s*[\"']green[\"']\\s*\\)", flags: "m", linePattern: "colors\\.discard\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasLen", label: "Print the number of items", pattern: "^[^#\\n]*print\\s*\\(\\s*len\\s*\\(\\s*colors\\s*\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*len\\s*\\(\\s*colors\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*colors\\.append\\s*\\(", flags: "m", msg: "Sets use <code class='w3-codespan'>add()</code>, not <code class='w3-codespan'>append()</code>." },
        { pattern: "^[^#\\n]*colors\\.remove\\s*\\(\\s*[\"']green[\"']", flags: "m", msg: "Use <code class='w3-codespan'>discard()</code> instead of <code class='w3-codespan'>remove()</code> - discard won't raise an error if the item doesn't exist." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
