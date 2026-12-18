window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "dictionaries_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a dictionary called <code class='w3-codespan'>car</code> with the keys <strong>\"brand\"</strong>, <strong>\"model\"</strong>, <strong>\"year\"</strong> and values <strong>\"Ford\"</strong>, <strong>\"Mustang\"</strong>, <strong>2024</strong></li>" +
        "<li style='margin-top:8px'>Print the value of the <strong>\"model\"</strong> key</li>" +
        "<li style='margin-top:8px'>Add a new key <strong>\"color\"</strong> with the value <strong>\"red\"</strong></li>" +
        "<li style='margin-top:8px'>Remove the <strong>\"brand\"</strong> key using <code class='w3-codespan'>pop()</code></li>" +
        "<li style='margin-top:8px'>Print the dictionary</li>" +
        "</ol>",
      starter:
        "# Create the dictionary\n" +
        "\n" +
        "# Print the model\n" +
        "\n" +
        "# Add a color key\n" +
        "\n" +
        "# Remove the brand key\n" +
        "\n" +
        "# Print the dictionary\n" +
        "\n",
      solution:
        "# Create the dictionary\n" +
        "car = {\"brand\": \"Ford\", \"model\": \"Mustang\", \"year\": 2024}\n" +
        "\n" +
        "# Print the model\n" +
        "print(car[\"model\"])\n" +
        "\n" +
        "# Add a color key\n" +
        "car[\"color\"] = \"red\"\n" +
        "\n" +
        "# Remove the brand key\n" +
        "car.pop(\"brand\")\n" +
        "\n" +
        "# Print the dictionary\n" +
        "print(car)\n",
      requirements: [
        { type: "regex", id: "hasDict", label: "Create dictionary <code class=\"w3-codespan\">car</code>", pattern: "^[^#\\n]*car\\s*=\\s*(\\{|dict\\s*\\()", flags: "m", linePattern: "car\\s*=\\s*(\\{|dict\\s*\\()", lineFlags: "" },
        { type: "regex", id: "hasPrintModel", label: "Print the <strong>\"model\"</strong> value", pattern: "^[^#\\n]*car\\s*=[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*car\\[\\s*[\"']model[\"']\\s*\\]\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*car\\[\\s*[\"']model[\"']\\s*\\]", lineFlags: "" },
        { type: "regex", id: "hasAddColor", label: "Add <strong>\"color\"</strong> key with value <strong>\"red\"</strong>", pattern: "^[^#\\n]*car(\\[\\s*[\"']color[\"']\\s*\\]\\s*=\\s*[\"']red[\"']|\\.update\\s*\\(\\s*\\{\\s*[\"']color[\"']\\s*:\\s*[\"']red[\"']\\s*\\}\\s*\\))", flags: "m", linePattern: "car(\\[\\s*[\"']color[\"']\\s*\\]\\s*=\\s*[\"']red[\"']|\\.update\\s*\\(\\s*\\{\\s*[\"']color[\"']\\s*:\\s*[\"']red[\"']\\s*\\}\\s*\\))", lineFlags: "" },
        { type: "regex", id: "hasRemoveBrand", label: "Remove <strong>\"brand\"</strong> using <code class=\"w3-codespan\">pop()</code>", pattern: "^[^#\\n]*car\\.pop\\s*\\(\\s*[\"']brand[\"']\\s*\\)", flags: "m", linePattern: "car\\.pop\\s*\\(\\s*[\"']brand[\"']", lineFlags: "" },
        { type: "regex", id: "hasPrintDict", label: "Print the dictionary", pattern: "^[^#\\n]*car\\.pop\\s*\\([\\s\\S]*^[^#\\n]*print\\s*\\(\\s*car\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*car\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*car\\.remove\\s*\\(", flags: "m", msg: "Dictionaries use <code class='w3-codespan'>pop()</code> to remove items, not <code class='w3-codespan'>remove()</code>." },
        { pattern: "^[^#\\n]*car\\.append\\s*\\(", flags: "m", msg: "Dictionaries don't use <code class='w3-codespan'>append()</code>. Add a key with <code class='w3-codespan'>car[\"color\"] = \"red\"</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
