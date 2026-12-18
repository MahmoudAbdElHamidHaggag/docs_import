window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "lists_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a list called <code class='w3-codespan'>colors</code> with the values <strong>\"red\"</strong>, <strong>\"green\"</strong>, <strong>\"blue\"</strong></li>" +
        "<li style='margin-top:8px'>Print the first item in the list</li>" +
        "<li style='margin-top:8px'>Change the second item to <strong>\"yellow\"</strong></li>" +
        "<li style='margin-top:8px'>Add <strong>\"purple\"</strong> to the end of the list using <code class='w3-codespan'>append()</code></li>" +
        "<li style='margin-top:8px'>Remove <strong>\"red\"</strong> from the list using <code class='w3-codespan'>remove()</code></li>" +
        "<li style='margin-top:8px'>Print the list</li>" +
        "</ol>",
      starter:
        "# Create a list\n" +
        "\n" +
        "# Print the first item\n" +
        "\n" +
        "# Change the second item to \"yellow\"\n" +
        "\n" +
        "# Add \"purple\" to the end\n" +
        "\n" +
        "# Remove \"red\"\n" +
        "\n" +
        "# Print the list\n" +
        "\n",
      solution:
        "# Create a list\n" +
        "colors = [\"red\", \"green\", \"blue\"]\n" +
        "\n" +
        "# Print the first item\n" +
        "print(colors[0])\n" +
        "\n" +
        "# Change the second item to \"yellow\"\n" +
        "colors[1] = \"yellow\"\n" +
        "\n" +
        "# Add \"purple\" to the end\n" +
        "colors.append(\"purple\")\n" +
        "\n" +
        "# Remove \"red\"\n" +
        "colors.remove(\"red\")\n" +
        "\n" +
        "# Print the list\n" +
        "print(colors)\n",
      requirements: [
        { type: "regex", id: "hasList", label: "Create list <code class=\"w3-codespan\">colors</code> with three items", pattern: "^[^#\\n]*colors\\s*=\\s*\\[\\s*(?=.*[\"']red[\"'])(?=.*[\"']green[\"'])(?=.*[\"']blue[\"']).*\\]", flags: "m", linePattern: "colors\\s*=\\s*\\[", lineFlags: "" },
        { type: "regex", id: "hasPrintFirst", label: "Print the first item", pattern: "^[^#\\n]*colors\\s*=\\s*\\[[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*colors\\[\\s*0\\s*\\]\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*colors\\[\\s*0\\s*\\]", lineFlags: "" },
        { type: "regex", id: "hasChange", label: "Change the second item to <strong>\"yellow\"</strong>", pattern: "^[^#\\n]*colors\\[\\s*1\\s*\\]\\s*=\\s*[\"']yellow[\"']", flags: "m", linePattern: "colors\\[\\s*1\\s*\\]\\s*=", lineFlags: "" },
        { type: "regex", id: "hasAppend", label: "Add <strong>\"purple\"</strong> using <code class=\"w3-codespan\">append()</code>", pattern: "^[^#\\n]*colors\\.append\\s*\\(\\s*[\"']purple[\"']\\s*\\)", flags: "m", linePattern: "colors\\.append\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasRemove", label: "Remove <strong>\"red\"</strong> using <code class=\"w3-codespan\">remove()</code>", pattern: "^[^#\\n]*colors\\.remove\\s*\\(\\s*[\"']red[\"']\\s*\\)", flags: "m", linePattern: "colors\\.remove\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasPrintList", label: "Print the list", pattern: "^[^#\\n]*colors\\.remove\\s*\\([\\s\\S]*^[^#\\n]*print\\s*\\(\\s*colors\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*colors\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*colors\\[\\s*1\\s*\\]\\s*=\\s*[\"']yellow[\"'][\\s\\S]*^[^#\\n]*colors\\s*=\\s*\\[", flags: "m", msg: "Create the list <strong>before</strong> trying to change items in it." },
        { pattern: "^[^#\\n]*colors\\.add\\s*\\(", flags: "m", msg: "Lists use <code class='w3-codespan'>append()</code> to add items, not <code class='w3-codespan'>add()</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
