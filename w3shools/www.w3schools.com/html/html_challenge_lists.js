window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "lists_types",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create an unordered list (<code class='w3-codespan'>&lt;ul&gt;</code>) with three items: <strong>Coffee</strong>, <strong>Tea</strong>, <strong>Milk</strong></li>" +
        "<li style='margin-top:8px'>Create an ordered list (<code class='w3-codespan'>&lt;ol&gt;</code>) with three items: <strong>Wake up</strong>, <strong>Eat breakfast</strong>, <strong>Go to work</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Day</h1>\n" +
        "\n" +
        "<h2>Shopping List</h2>\n" +
        "<!-- Add an unordered list here -->\n" +
        "\n" +
        "<h2>Morning Routine</h2>\n" +
        "<!-- Add an ordered list here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Day</h1>\n" +
        "\n" +
        "<h2>Shopping List</h2>\n" +
        "<ul>\n" +
        "  <li>Coffee</li>\n" +
        "  <li>Tea</li>\n" +
        "  <li>Milk</li>\n" +
        "</ul>\n" +
        "\n" +
        "<h2>Morning Routine</h2>\n" +
        "<ol>\n" +
        "  <li>Wake up</li>\n" +
        "  <li>Eat breakfast</li>\n" +
        "  <li>Go to work</li>\n" +
        "</ol>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasUl", label: "Create an unordered list with <strong>Coffee</strong>, <strong>Tea</strong>, <strong>Milk</strong>", pattern: "<ul>[\\s\\S]*<li>\\s*Coffee\\s*</li>[\\s\\S]*<li>\\s*Tea\\s*</li>[\\s\\S]*<li>\\s*Milk\\s*</li>[\\s\\S]*</ul>", flags: "i", linePattern: "</?ul>|</?li>", lineFlags: "i" },
        { type: "regex", id: "hasOl", label: "Create an ordered list with <strong>Wake up</strong>, <strong>Eat breakfast</strong>, <strong>Go to work</strong>", pattern: "<ol>[\\s\\S]*<li>\\s*Wake up\\s*</li>[\\s\\S]*<li>\\s*Eat breakfast\\s*</li>[\\s\\S]*<li>\\s*Go to work\\s*</li>[\\s\\S]*</ol>", flags: "i", linePattern: "</?ol>|</?li>", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<ol>[\\s\\S]*Coffee", flags: "i", msg: "A shopping list should use an <strong>unordered</strong> list (<code class='w3-codespan'>&lt;ul&gt;</code>), not an ordered list." },
        { pattern: "<ul>[\\s\\S]*Wake up", flags: "i", msg: "A morning routine has a specific order - use an <strong>ordered</strong> list (<code class='w3-codespan'>&lt;ol&gt;</code>)." },
        { pattern: "<li>[\\s\\S]*<li>(?!\\s*<)", flags: "i", msg: "Don't forget to close each list item with <code class='w3-codespan'>&lt;/li&gt;</code>." }
      ]
    }
  ]
};
