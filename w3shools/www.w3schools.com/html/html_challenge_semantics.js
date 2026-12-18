window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "semantics_layout",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Replace <code class='w3-codespan'>&lt;div class=\"header\"&gt;</code> with a <code class='w3-codespan'>&lt;header&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Replace <code class='w3-codespan'>&lt;div class=\"nav\"&gt;</code> with a <code class='w3-codespan'>&lt;nav&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Replace <code class='w3-codespan'>&lt;div class=\"article\"&gt;</code> with an <code class='w3-codespan'>&lt;article&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Replace <code class='w3-codespan'>&lt;div class=\"footer\"&gt;</code> with a <code class='w3-codespan'>&lt;footer&gt;</code> element</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"header\">\n" +
        "  <h1>My Blog</h1>\n" +
        "</div>\n" +
        "\n" +
        "<div class=\"nav\">\n" +
        "  <a href=\"#\">Home</a> |\n" +
        "  <a href=\"#\">About</a> |\n" +
        "  <a href=\"#\">Contact</a>\n" +
        "</div>\n" +
        "\n" +
        "<div class=\"article\">\n" +
        "  <h2>My First Post</h2>\n" +
        "  <p>This is my very first blog post!</p>\n" +
        "</div>\n" +
        "\n" +
        "<div class=\"footer\">\n" +
        "  <p>Copyright 2026</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<header>\n" +
        "  <h1>My Blog</h1>\n" +
        "</header>\n" +
        "\n" +
        "<nav>\n" +
        "  <a href=\"#\">Home</a> |\n" +
        "  <a href=\"#\">About</a> |\n" +
        "  <a href=\"#\">Contact</a>\n" +
        "</nav>\n" +
        "\n" +
        "<article>\n" +
        "  <h2>My First Post</h2>\n" +
        "  <p>This is my very first blog post!</p>\n" +
        "</article>\n" +
        "\n" +
        "<footer>\n" +
        "  <p>Copyright 2026</p>\n" +
        "</footer>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasHeader", label: "Use a <code class=\"w3-codespan\">&lt;header&gt;</code> element", pattern: "<header>[\\s\\S]*My Blog[\\s\\S]*</header>", flags: "i", linePattern: "</?header>|<h1>", lineFlags: "i" },
        { type: "regex", id: "hasNav", label: "Use a <code class=\"w3-codespan\">&lt;nav&gt;</code> element", pattern: "<nav>[\\s\\S]*Home[\\s\\S]*</nav>", flags: "i", linePattern: "</?nav>|<a ", lineFlags: "i" },
        { type: "regex", id: "hasArticle", label: "Use an <code class=\"w3-codespan\">&lt;article&gt;</code> element", pattern: "<article>[\\s\\S]*My First Post[\\s\\S]*</article>", flags: "i", linePattern: "</?article>|<h2>|<p>", lineFlags: "i" },
        { type: "regex", id: "hasFooter", label: "Use a <code class=\"w3-codespan\">&lt;footer&gt;</code> element", pattern: "<footer>[\\s\\S]*Copyright[\\s\\S]*</footer>", flags: "i", linePattern: "</?footer>|Copyright", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<div class\\s*=\\s*[\"']header[\"']>", flags: "i", msg: "Replace <code class='w3-codespan'>&lt;div class=\"header\"&gt;</code> with the semantic <code class='w3-codespan'>&lt;header&gt;</code> element." },
        { pattern: "<div class\\s*=\\s*[\"']footer[\"']>", flags: "i", msg: "Replace <code class='w3-codespan'>&lt;div class=\"footer\"&gt;</code> with the semantic <code class='w3-codespan'>&lt;footer&gt;</code> element." }
      ]
    }
  ]
};
