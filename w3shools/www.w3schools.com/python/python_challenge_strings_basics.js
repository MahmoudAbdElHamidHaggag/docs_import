window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "strings_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>txt</code> with the value <strong>\"Hello, World!\"</strong></li>" +
        "<li style='margin-top:8px'>Print the characters from index <strong>2</strong> to <strong>5</strong> (slicing)</li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>txt</code> converted to <strong>upper case</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>name</code> with the value <strong>\"Python\"</strong></li>" +
        "<li style='margin-top:8px'>Use an <strong>f-string</strong> to print <strong>\"I love Python\"</strong> using the <code class='w3-codespan'>name</code> variable</li>" +
        "</ol>",
      starter:
        "# Create the variable\n" +
        "\n" +
        "# Print characters from index 2 to 5\n" +
        "\n" +
        "# Print in upper case\n" +
        "\n" +
        "# Create the name variable\n" +
        "\n" +
        "# Print using an f-string\n" +
        "\n",
      solution:
        "# Create the variable\n" +
        "txt = \"Hello, World!\"\n" +
        "\n" +
        "# Print characters from index 2 to 5\n" +
        "print(txt[2:5])\n" +
        "\n" +
        "# Print in upper case\n" +
        "print(txt.upper())\n" +
        "\n" +
        "# Create the name variable\n" +
        "name = \"Python\"\n" +
        "\n" +
        "# Print using an f-string\n" +
        "print(f\"I love {name}\")\n",
      requirements: [
        { type: "regex", id: "hasTxt", label: "Create <code class=\"w3-codespan\">txt</code> with <strong>\"Hello, World!\"</strong>", pattern: "^[^#\\n]*txt\\s*=\\s*[\"']Hello, World![\"']", flags: "m", linePattern: "txt\\s*=\\s*[\"']Hello, World![\"']", lineFlags: "" },
        { type: "regex", id: "hasSlice", label: "Print characters from index 2 to 5", pattern: "^[^#\\n]*txt\\s*=[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*txt\\[\\s*2\\s*:\\s*5\\s*\\]\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*txt\\[\\s*2\\s*:\\s*5\\s*\\]", lineFlags: "" },
        { type: "regex", id: "hasUpper", label: "Print in upper case", pattern: "^[^#\\n]*txt\\s*=[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*txt\\.upper\\s*\\(\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*txt\\.upper\\s*\\(\\)", lineFlags: "" },
        { type: "regex", id: "hasName", label: "Create <code class=\"w3-codespan\">name</code> with <strong>\"Python\"</strong>", pattern: "^[^#\\n]*name\\s*=\\s*[\"']Python[\"']", flags: "m", linePattern: "name\\s*=\\s*[\"']Python[\"']", lineFlags: "" },
        { type: "regex", id: "hasFString", label: "Print using an f-string", pattern: "^[^#\\n]*name\\s*=[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*f[\"']I love \\{name\\}[\"']\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*f[\"']I love \\{name\\}[\"']", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*print\\s*\\(\\s*txt\\[\\s*2\\s*,\\s*5\\s*\\]", flags: "m", msg: "Use a <strong>colon</strong> for slicing: <code class='w3-codespan'>txt[2:5]</code>, not a comma." },
        { pattern: "^[^#\\n]*print\\s*\\(\\s*[\"']I love[\"']\\s*\\+", flags: "m", msg: "Try using an <strong>f-string</strong> instead of concatenation: <code class='w3-codespan'>f\"I love {name}\"</code>" },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
