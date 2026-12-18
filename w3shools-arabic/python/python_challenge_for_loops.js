window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "for_combined",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a list called <code class='w3-codespan'>fruits</code> with: <strong>\"apple\"</strong>, <strong>\"banana\"</strong>, <strong>\"cherry\"</strong></li>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>for</code> loop that prints each item in <code class='w3-codespan'>fruits</code></li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>break</code> to stop the loop when the item is <strong>\"banana\"</strong></li>" +
        "</ol>",
      starter:
        "# Create the fruits list\n" +
        "\n" +
        "# Loop through fruits, break at \"banana\"\n" +
        "\n" +
        "\n" +
        "\n",
      solution:
        "# Create the fruits list\n" +
        "fruits = [\"apple\", \"banana\", \"cherry\"]\n" +
        "\n" +
        "# Loop through fruits, break at \"banana\"\n" +
        "for x in fruits:\n" +
        "  print(x)\n" +
        "  if x == \"banana\":\n" +
        "    break\n",
      requirements: [
        { type: "regex", id: "hasList", label: "Create list <code class=\"w3-codespan\">fruits</code> with apple, banana, cherry", pattern: "^[^#\\n]*fruits\\s*=\\s*\\[\\s*[\"']apple[\"']\\s*,\\s*[\"']banana[\"']\\s*,\\s*[\"']cherry[\"']\\s*\\]", flags: "m", linePattern: "fruits\\s*=\\s*\\[", lineFlags: "" },
        { type: "regex", id: "hasForFruits", label: "Write a <code class=\"w3-codespan\">for</code> loop through <code class=\"w3-codespan\">fruits</code>", pattern: "^[^#\\n]*for\\s+\\w+\\s+in\\s+fruits\\s*:", flags: "m", linePattern: "for\\s+\\w+\\s+in\\s+fruits\\s*:", lineFlags: "" },
        { type: "regex", id: "hasBreak", label: "Use <code class=\"w3-codespan\">break</code> when item is <strong>\"banana\"</strong>", pattern: "^[^#\\n]*if\\s+\\w+\\s*==\\s*[\"']banana[\"']\\s*:[\\s\\S]*?break", flags: "m", linePattern: "if\\s+\\w+\\s*==\\s*[\"']banana[\"']\\s*:|break", lineFlags: "" }
      ],
      commonMistakes: [
{ pattern: "^[^#\\n]*if\\s+\\w+\\s*==\\s*[\"']banana[\"']\\s*:[\\s\\S]*?break[\\s\\S]*?print", flags: "m", msg: "Print the item <em>before</em> the break check, so that \"banana\" is still printed before the loop stops." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
