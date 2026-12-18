window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "classes_usage",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;style&gt;</code> element in the <code class='w3-codespan'>&lt;head&gt;</code></li>" +
        "<li style='margin-top:8px'>Create a class called <strong>.city</strong> with <strong>background-color: tomato;</strong> and <strong>padding: 10px;</strong></li>" +
        "<li style='margin-top:8px'>Add <code class='w3-codespan'>class=\"city\"</code> to both <code class='w3-codespan'>&lt;h2&gt;</code> elements</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<!-- Add style here -->\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>London</h2>\n" +
        "<p>London is the capital of England.</p>\n" +
        "\n" +
        "<h2>Paris</h2>\n" +
        "<p>Paris is the capital of France.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".city {\n" +
        "  background-color: tomato;\n" +
        "  padding: 10px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2 class=\"city\">London</h2>\n" +
        "<p>London is the capital of England.</p>\n" +
        "\n" +
        "<h2 class=\"city\">Paris</h2>\n" +
        "<p>Paris is the capital of France.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyle", label: "Add a <code class=\"w3-codespan\">&lt;style&gt;</code> element in the <code class=\"w3-codespan\">&lt;head&gt;</code>", pattern: "<head>[\\s\\S]*<style>[\\s\\S]*</style>[\\s\\S]*</head>", flags: "i", linePattern: "</?style>|\\.city|background-color|padding|\\}", lineFlags: "i" },
        { type: "regex", id: "hasClass", label: "Create a <strong>.city</strong> class with the specified styles", pattern: "\\.city\\s*\\{[^}]*background-color\\s*:\\s*tomato[^}]*padding\\s*:\\s*10px", flags: "i", linePattern: "\\.city", lineFlags: "i" },
        { type: "regex", id: "hasH2London", label: "Add <code class=\"w3-codespan\">class=\"city\"</code> to the London heading", pattern: "<h2\\s[^>]*class\\s*=\\s*[\"'][^\"']*city[^\"']*[\"'][^>]*>\\s*London", flags: "i", linePattern: "class\\s*=\\s*[\"'][^\"']*city[^\"']*[\"'][^>]*>\\s*London", lineFlags: "i" },
        { type: "regex", id: "hasH2Paris", label: "Add <code class=\"w3-codespan\">class=\"city\"</code> to the Paris heading", pattern: "<h2\\s[^>]*class\\s*=\\s*[\"'][^\"']*city[^\"']*[\"'][^>]*>\\s*Paris", flags: "i", linePattern: "class\\s*=\\s*[\"'][^\"']*city[^\"']*[\"'][^>]*>\\s*Paris", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "#city\\s*\\{", flags: "i", msg: "Use a period (.) for class selectors, not a hash (#). The hash is for id selectors." },
        { pattern: "<h2\\s[^>]*style\\s*=\\s*[\"'].*tomato", flags: "i", msg: "Use the <code class='w3-codespan'>class</code> attribute instead of inline styles - that way both headings share the same style." }
      ]
    }
  ]
};
