window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "statements",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a statement that prints <strong>\"Hello World!\"</strong></li>" +
        "<li style='margin-top:8px'>Write a statement that prints <strong>\"Have a good day.\"</strong></li>" +
        "<li style='margin-top:8px'>Write a statement that prints <strong>\"Learning Python is fun!\"</strong></li>" +
        "</ol>",
      starter:
        "# Print \"Hello World!\"\n" +
        "\n" +
        "# Print \"Have a good day.\"\n" +
        "\n" +
        "# Print \"Learning Python is fun!\"\n" +
        "\n",
      solution:
        "# Print \"Hello World!\"\n" +
        "print(\"Hello World!\")\n" +
        "\n" +
        "# Print \"Have a good day.\"\n" +
        "print(\"Have a good day.\")\n" +
        "\n" +
        "# Print \"Learning Python is fun!\"\n" +
        "print(\"Learning Python is fun!\")\n",
      requirements: [
        { type: "regex", id: "hasHello", label: "Print <strong>\"Hello World!\"</strong>", pattern: "^[^#\\n]*print\\s*\\(\\s*[\"']Hello World![\"']\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*[\"']Hello World![\"']\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasGoodDay", label: "Print <strong>\"Have a good day.\"</strong>", pattern: "^[^#\\n]*print\\s*\\(\\s*[\"']Have a good day\\.[\"']\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*[\"']Have a good day\\.[\"']\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasFun", label: "Print <strong>\"Learning Python is fun!\"</strong>", pattern: "^[^#\\n]*print\\s*\\(\\s*[\"']Learning Python is fun![\"']\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*[\"']Learning Python is fun![\"']\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
