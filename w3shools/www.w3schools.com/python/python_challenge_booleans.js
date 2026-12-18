window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "booleans",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Print the result of <code class='w3-codespan'>10 > 9</code></li>" +
        "<li style='margin-top:8px'>Print the result of <code class='w3-codespan'>10 == 9</code></li>" +
        "<li style='margin-top:8px'>Print the result of <code class='w3-codespan'>bool(\"Hello\")</code></li>" +
        "<li style='margin-top:8px'>Print the result of <code class='w3-codespan'>bool(0)</code></li>" +
        "</ol>",
      starter:
        "# Print the result of 10 > 9\n" +
        "\n" +
        "# Print the result of 10 == 9\n" +
        "\n" +
        "# Print the result of bool(\"Hello\")\n" +
        "\n" +
        "# Print the result of bool(0)\n" +
        "\n",
      solution:
        "# Print the result of 10 > 9\n" +
        "print(10 > 9)\n" +
        "\n" +
        "# Print the result of 10 == 9\n" +
        "print(10 == 9)\n" +
        "\n" +
        "# Print the result of bool(\"Hello\")\n" +
        "print(bool(\"Hello\"))\n" +
        "\n" +
        "# Print the result of bool(0)\n" +
        "print(bool(0))\n",
      requirements: [
        { type: "regex", id: "hasGt", label: "Print the result of <code class=\"w3-codespan\">10 > 9</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*10\\s*>\\s*9\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*10\\s*>\\s*9", lineFlags: "" },
        { type: "regex", id: "hasEq", label: "Print the result of <code class=\"w3-codespan\">10 == 9</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*10\\s*==\\s*9\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*10\\s*==\\s*9", lineFlags: "" },
        { type: "regex", id: "hasBoolStr", label: "Print the result of <code class=\"w3-codespan\">bool(\"Hello\")</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*bool\\s*\\(\\s*[\"']Hello[\"']\\s*\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*bool\\s*\\(\\s*[\"']Hello[\"']", lineFlags: "" },
        { type: "regex", id: "hasBoolZero", label: "Print the result of <code class=\"w3-codespan\">bool(0)</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*bool\\s*\\(\\s*0\\s*\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*bool\\s*\\(\\s*0\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*print\\s*\\(\\s*True\\s*\\)", flags: "m", msg: "Print the <em>expression</em>, not the result. Use <code class='w3-codespan'>print(10 > 9)</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
