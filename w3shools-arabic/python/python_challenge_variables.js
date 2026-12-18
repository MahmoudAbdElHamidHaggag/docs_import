window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "variables_create",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>x</code> and assign it the value <strong>5</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>y</code> and assign it the value <strong>\"John\"</strong></li>" +
        "<li style='margin-top:8px'>Use the <code class='w3-codespan'>type()</code> function to print the type of <code class='w3-codespan'>x</code></li>" +
        "</ol>",
      starter:
        "# Create variable x with value 5\n" +
        "\n" +
        "# Create variable y with value \"John\"\n" +
        "\n" +
        "# Print the type of x\n" +
        "\n",
      solution:
        "# Create variable x with value 5\n" +
        "x = 5\n" +
        "\n" +
        "# Create variable y with value \"John\"\n" +
        "y = \"John\"\n" +
        "\n" +
        "# Print the type of x\n" +
        "print(type(x))\n",
      requirements: [
        { type: "regex", id: "hasX", label: "Create variable <code class=\"w3-codespan\">x</code> with value <strong>5</strong>", pattern: "^[^#\\n]*x\\s*=\\s*5\\b", flags: "m", linePattern: "x\\s*=\\s*5\\b", lineFlags: "" },
        { type: "regex", id: "hasY", label: "Create variable <code class=\"w3-codespan\">y</code> with value <strong>\"John\"</strong>", pattern: "^[^#\\n]*y\\s*=\\s*[\"']John[\"']", flags: "m", linePattern: "y\\s*=\\s*[\"']John[\"']", lineFlags: "" },
        { type: "regex", id: "hasType", label: "Print the type of <code class=\"w3-codespan\">x</code>", pattern: "^[^#\\n]*x\\s*=\\s*5[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*type\\s*\\(\\s*x\\s*\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*type\\s*\\(\\s*x\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
{ pattern: "^[^#\\n]*print\\s+type", flags: "m", msg: "In Python 3, both <code class='w3-codespan'>print</code> and <code class='w3-codespan'>type</code> need parentheses: <code class='w3-codespan'>print(type(x))</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
