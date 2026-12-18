window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "counter_sections",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>On the <code class='w3-codespan'>body</code>, reset a counter named <strong>section</strong> using <code class='w3-codespan'>counter-reset</code></li>" +
        "<li style='margin-top:8px'>On each <code class='w3-codespan'>h2</code>, increment the counter using <code class='w3-codespan'>counter-increment: section</code></li>" +
        "<li style='margin-top:8px'>On <code class='w3-codespan'>h2::before</code>, display the counter using <code class='w3-codespan'>content: counter(section) \". \"</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {\n" +
        "  /* reset the counter */\n" +
        "}\n" +
        "\n" +
        "h2 {\n" +
        "  /* increment the counter */\n" +
        "}\n" +
        "\n" +
        "h2::before {\n" +
        "  /* display the counter */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>CSS Counters</h1>\n" +
        "<h2>HTML</h2>\n" +
        "<h2>CSS</h2>\n" +
        "<h2>JavaScript</h2>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "body {\n" +
        "  counter-reset: section;\n" +
        "}\n" +
        "\n" +
        "h2 {\n" +
        "  counter-increment: section;\n" +
        "}\n" +
        "\n" +
        "h2::before {\n" +
        "  content: counter(section) \". \";\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>CSS Counters</h1>\n" +
        "<h2>HTML</h2>\n" +
        "<h2>CSS</h2>\n" +
        "<h2>JavaScript</h2>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasReset", label: "Reset the counter on <code class=\"w3-codespan\">body</code>", pattern: "body\\s*\\{[^}]*counter-reset\\s*:\\s*section", flags: "i", linePattern: "counter-reset\\s*:\\s*section", lineFlags: "i" },
        { type: "regex", id: "hasIncrement", label: "Increment the counter on <code class=\"w3-codespan\">h2</code>", pattern: "h2\\s*\\{[^}]*counter-increment\\s*:\\s*section", flags: "i", linePattern: "counter-increment\\s*:\\s*section", lineFlags: "i" },
        { type: "regex", id: "hasContent", label: "Display the counter with <code class=\"w3-codespan\">h2::before</code>", pattern: "h2::before\\s*\\{[^}]*content\\s*:[^}]*counter\\s*\\(\\s*section\\s*\\)", flags: "i", linePattern: "content\\s*:.*counter", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "counter-increment\\s*:\\s*section[^}]*counter-reset", flags: "i", msg: "The counter must be <strong>reset</strong> on the body first, then <strong>incremented</strong> on each h2." },
        { pattern: "h2:before", flags: "", msg: "Use the double-colon syntax <code class='w3-codespan'>h2::before</code> for pseudo-elements (CSS3 standard)." }
      ]
    }
  ]
};
