window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "arrays",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a list called <code class='w3-codespan'>cars</code> with the values <strong>\"Ford\"</strong>, <strong>\"Volvo\"</strong>, <strong>\"BMW\"</strong></li>" +
        "<li style='margin-top:8px'>Print the first item in the list</li>" +
        "<li style='margin-top:8px'>Change the second item to <strong>\"Toyota\"</strong></li>" +
        "<li style='margin-top:8px'>Print the list</li>" +
        "</ol>",
      starter:
        "# Create a list\n\n" +
        "# Print the first item\n\n" +
        "# Change the second item to \"Toyota\"\n\n" +
        "# Print the list\n\n",
      solution:
        "# Create a list\n" +
        "cars = [\"Ford\", \"Volvo\", \"BMW\"]\n\n" +
        "# Print the first item\n" +
        "print(cars[0])\n\n" +
        "# Change the second item to \"Toyota\"\n" +
        "cars[1] = \"Toyota\"\n\n" +
        "# Print the list\n" +
        "print(cars)\n",
      requirements: [
        { type: "regex", id: "hasList", label: "Create list <code class=\"w3-codespan\">cars</code>", pattern: "^[^#\\n]*cars\\s*=\\s*\\[", flags: "m", linePattern: "cars\\s*=\\s*\\[", lineFlags: "" },
        { type: "regex", id: "hasFirst", label: "Print the first item", pattern: "^[^#\\n]*cars\\s*=\\s*\\[[\\s\\S]*^[^#\\n]*print\\s*\\(\\s*cars\\[\\s*0\\s*\\]\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*cars\\[\\s*0\\s*\\]", lineFlags: "" },
        { type: "regex", id: "hasChange", label: "Change second item to <strong>\"Toyota\"</strong>", pattern: "^[^#\\n]*cars\\s*=\\s*\\[[\\s\\S]*^[^#\\n]*cars\\[\\s*1\\s*\\]\\s*=\\s*[\"']Toyota[\"']", flags: "m", linePattern: "cars\\[\\s*1\\s*\\]\\s*=", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print the list", pattern: "^[^#\\n]*cars\\[\\s*1\\s*\\]\\s*=\\s*[\"']Toyota[\"'][\\s\\S]*^[^#\\n]*print\\s*\\(\\s*cars\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*cars\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*cars\\[\\s*1\\s*\\]\\s*=\\s*[\"']Volvo[\"']", flags: "m", msg: "Change the second item to <strong>\"Toyota\"</strong>, not \"Volvo\"." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
