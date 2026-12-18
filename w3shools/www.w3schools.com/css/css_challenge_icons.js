window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "icons_fa_library",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add the Font Awesome icon library: insert a <code class='w3-codespan'>&lt;link&gt;</code> with rel <strong>\"stylesheet\"</strong> and href <strong>\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css\"</strong></li>" +
        "<li style='margin-top:8px'>Use the library: add the class <strong>fa fa-cloud</strong> to the first <code class='w3-codespan'>&lt;i&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Add the class <strong>fa fa-heart</strong> to the second <code class='w3-codespan'>&lt;i&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Style the icons: set <code class='w3-codespan'>.fa</code> font-size to <strong>36px</strong> and color to <strong>#04AA6D</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<!-- add Font Awesome link here -->\n" +
        "<style>\n" +
        ".fa {\n" +
        "  /* font-size, color */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>Cloud: <i class=\"\"></i></p>\n" +
        "<p>Heart: <i class=\"\"></i></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<link rel=\"stylesheet\" href=\"https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css\">\n" +
        "<style>\n" +
        ".fa {\n" +
        "  font-size: 36px;\n" +
        "  color: #04AA6D;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p>Cloud: <i class=\"fa fa-cloud\"></i></p>\n" +
        "<p>Heart: <i class=\"fa fa-heart\"></i></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasLink", label: "Add the Font Awesome <code class=\"w3-codespan\">&lt;link&gt;</code> stylesheet", pattern: "<link[^>]*font-awesome[^>]*/?>", flags: "i", linePattern: "<link[^>]*font-awesome", lineFlags: "i" },
        { type: "regex", id: "hasCloud", label: "Add class <strong>fa fa-cloud</strong> to the first icon", pattern: "^(?:(?!<i[\\s>])[\\s\\S])*<i\\s[^>]*class\\s*=\\s*[\"'][^\"']*fa\\s+fa-cloud", flags: "i", linePattern: "fa\\s+fa-cloud", lineFlags: "i" },
        { type: "regex", id: "hasHeart", label: "Add class <strong>fa fa-heart</strong> to the second icon", pattern: "^(?:(?!<i[\\s>])[\\s\\S])*<i[\\s>](?:(?!<i[\\s>])[\\s\\S])*<i\\s[^>]*class\\s*=\\s*[\"'][^\"']*fa\\s+fa-heart", flags: "i", linePattern: "fa\\s+fa-heart", lineFlags: "i" },
        { type: "regex", id: "hasSize", label: "Set <code class=\"w3-codespan\">.fa</code> font-size to <strong>36px</strong>", pattern: "\\.fa\\s*\\{[^}]*font-size\\s*:\\s*36px", flags: "i", linePattern: "font-size\\s*:\\s*36px", lineFlags: "i" },
        { type: "regex", id: "hasColor", label: "Set <code class=\"w3-codespan\">.fa</code> color to <strong>#04AA6D</strong>", pattern: "\\.fa\\s*\\{[^}]*color\\s*:\\s*#04AA6D", flags: "i", linePattern: "color\\s*:\\s*#04AA6D", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<link[^>]*href\\s*=\\s*[\"']font-awesome", flags: "i", msg: "Use the full CDN URL for Font Awesome: <code class='w3-codespan'>https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css</code>" },
        { pattern: "class\\s*=\\s*[\"']fa-cloud[\"']", flags: "i", msg: "Font Awesome icons need both the base class and the icon class: <code class='w3-codespan'>class=\"fa fa-cloud\"</code>, not just <code class='w3-codespan'>class=\"fa-cloud\"</code>." }
      ]
    }
  ]
};
