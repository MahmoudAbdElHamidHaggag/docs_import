window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "tuples_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a tuple called <code class='w3-codespan'>fruits</code> with the values <strong>\"apple\"</strong>, <strong>\"banana\"</strong>, <strong>\"cherry\"</strong></li>" +
        "<li style='margin-top:8px'>Print the second item in the tuple</li>" +
        "<li style='margin-top:8px'>Print the number of items using <code class='w3-codespan'>len()</code></li>" +
        "<li style='margin-top:8px'>Unpack the tuple into three variables <code class='w3-codespan'>a</code>, <code class='w3-codespan'>b</code>, <code class='w3-codespan'>c</code></li>" +
        "<li style='margin-top:8px'>Print the variable <code class='w3-codespan'>b</code></li>" +
        "</ol>",
      starter:
        "# Create the tuple\n" +
        "\n" +
        "# Print the second item\n" +
        "\n" +
        "# Print the number of items\n" +
        "\n" +
        "# Unpack the tuple\n" +
        "\n" +
        "# Print b\n" +
        "\n",
      solution:
        "# Create the tuple\n" +
        "fruits = (\"apple\", \"banana\", \"cherry\")\n" +
        "\n" +
        "# Print the second item\n" +
        "print(fruits[1])\n" +
        "\n" +
        "# Print the number of items\n" +
        "print(len(fruits))\n" +
        "\n" +
        "# Unpack the tuple\n" +
        "(a, b, c) = fruits\n" +
        "\n" +
        "# Print b\n" +
        "print(b)\n",
      requirements: [
        { type: "regex", id: "hasTuple", label: "Create tuple <code class=\"w3-codespan\">fruits</code>", pattern: "^[^#\\n]*fruits\\s*=\\s*\\(?\\s*(?=.*[\"']apple[\"'])(?=.*[\"']banana[\"'])(?=.*[\"']cherry[\"']).*\\)?", flags: "m", linePattern: "fruits\\s*=", lineFlags: "" },
        { type: "regex", id: "hasPrintSecond", label: "Print the second item", pattern: "^[^#\\n]*fruits\\s*=[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*fruits\\[\\s*1\\s*\\]\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*fruits\\[\\s*1\\s*\\]", lineFlags: "" },
        { type: "regex", id: "hasLen", label: "Print the number of items", pattern: "^[^#\\n]*fruits\\s*=[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*len\\s*\\(\\s*fruits\\s*\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*len\\s*\\(\\s*fruits\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasUnpack", label: "Unpack into <code class=\"w3-codespan\">a, b, c</code>", pattern: "^[^#\\n]*fruits\\s*=[\\s\\S]*^[^#\\n]*\\(?\\s*a\\s*,\\s*b\\s*,\\s*c\\s*\\)?\\s*=\\s*fruits", flags: "m", linePattern: "\\(?\\s*a\\s*,\\s*b\\s*,\\s*c\\s*\\)?\\s*=\\s*fruits", lineFlags: "" },
        { type: "regex", id: "hasPrintB", label: "Print <code class=\"w3-codespan\">b</code>", pattern: "^[^#\\n]*\\(?\\s*a\\s*,\\s*b\\s*,\\s*c\\s*\\)?\\s*=\\s*fruits[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*b\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*b\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*fruits\\s*=\\s*\\[", flags: "m", msg: "Use <strong>parentheses</strong> <code class='w3-codespan'>()</code> for tuples, not square brackets <code class='w3-codespan'>[]</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
