window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "datatypes",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>x</code> with the value <strong>5</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>y</code> with the value <strong>3.14</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>z</code> with the value <strong>\"Hello\"</strong></li>" +
        "<li style='margin-top:8px'>Print the data type of each variable using <code class='w3-codespan'>type()</code></li>" +
        "</ol>",
      starter:
        "# Create variables\n" +
        "\n\n\n" +
        "# Print the data type of each variable\n" +
        "\n\n\n",
      solution:
        "# Create variables\n" +
        "x = 5\n" +
        "y = 3.14\n" +
        "z = \"Hello\"\n" +
        "\n" +
        "# Print the data type of each variable\n" +
        "print(type(x))\n" +
        "print(type(y))\n" +
        "print(type(z))\n",
      requirements: [
        { type: "regex", id: "hasX", label: "Create <code class=\"w3-codespan\">x</code> with value <strong>5</strong>", pattern: "^[^#\\n]*x\\s*=\\s*5\\b", flags: "m", linePattern: "^[^#]*x\\s*=\\s*5\\b", lineFlags: "" },
        { type: "regex", id: "hasY", label: "Create <code class=\"w3-codespan\">y</code> with value <strong>3.14</strong>", pattern: "^[^#\\n]*y\\s*=\\s*3\\.14\\b", flags: "m", linePattern: "^[^#]*y\\s*=\\s*3\\.14", lineFlags: "" },
        { type: "regex", id: "hasZ", label: "Create <code class=\"w3-codespan\">z</code> with value <strong>\"Hello\"</strong>", pattern: "^[^#\\n]*z\\s*=\\s*[\"']Hello[\"']", flags: "m", linePattern: "^[^#]*z\\s*=\\s*[\"']Hello[\"']", lineFlags: "" },
        { type: "regex", id: "hasTypeX", label: "Print the type of <code class=\"w3-codespan\">x</code>", pattern: "^[^#\\n]*x\\s*=\\s*5[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*type\\s*\\(\\s*x\\s*\\)\\s*\\)", flags: "m", linePattern: "^[^#]*print\\s*\\(\\s*type\\s*\\(\\s*x\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasTypeY", label: "Print the type of <code class=\"w3-codespan\">y</code>", pattern: "^[^#\\n]*y\\s*=\\s*3\\.14[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*type\\s*\\(\\s*y\\s*\\)\\s*\\)", flags: "m", linePattern: "^[^#]*print\\s*\\(\\s*type\\s*\\(\\s*y\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasTypeZ", label: "Print the type of <code class=\"w3-codespan\">z</code>", pattern: "^[^#\\n]*z\\s*=\\s*[\"']Hello[\"'][\\s\\S]*^[^#\\n]*print\\s*\\(\\s*type\\s*\\(\\s*z\\s*\\)\\s*\\)", flags: "m", linePattern: "^[^#]*print\\s*\\(\\s*type\\s*\\(\\s*z\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*print\\s+type", flags: "m", msg: "Use parentheses: <code class='w3-codespan'>print(type(x))</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
