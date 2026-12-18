window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "min_max_responsive",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.card</code> width using min(): <strong>min(400px, 100%)</strong> (never wider than 400px or the viewport)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.card</code> min-height to <strong>200px</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>h2</code> font-size using max(): <strong>max(1.5rem, 3vw)</strong> (responsive but never too small)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".card {\n" +
        "  background-color: #f1f1f1;\n" +
        "  padding: 20px;\n" +
        "  border: 1px solid lightgray;\n" +
        "  margin: 0 auto;\n" +
        "  /* width with min(), min-height */\n" +
        "}\n" +
        "\n" +
        "h2 {\n" +
        "  color: dimgray;\n" +
        "  /* font-size with max() */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"card\">\n" +
        "  <h2>Responsive Card</h2>\n" +
        "  <p>This card uses min() and max() for responsive sizing.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".card {\n" +
        "  background-color: #f1f1f1;\n" +
        "  padding: 20px;\n" +
        "  border: 1px solid lightgray;\n" +
        "  margin: 0 auto;\n" +
        "  width: min(400px, 100%);\n" +
        "  min-height: 200px;\n" +
        "}\n" +
        "\n" +
        "h2 {\n" +
        "  color: dimgray;\n" +
        "  font-size: max(1.5rem, 3vw);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"card\">\n" +
        "  <h2>Responsive Card</h2>\n" +
        "  <p>This card uses min() and max() for responsive sizing.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMin", label: "Set <code class=\"w3-codespan\">.card</code> width to <strong>min(400px, 100%)</strong>", pattern: "\\.card\\s*\\{[^}]*width\\s*:\\s*min\\(\\s*400px\\s*,\\s*100%\\s*\\)", flags: "i", linePattern: "width\\s*:\\s*min\\(", lineFlags: "i" },
        { type: "regex", id: "hasMinH", label: "Set <code class=\"w3-codespan\">.card</code> min-height to <strong>200px</strong>", pattern: "\\.card\\s*\\{[^}]*min-height\\s*:\\s*200px", flags: "i", linePattern: "min-height\\s*:\\s*200px", lineFlags: "i" },
        { type: "regex", id: "hasMax", label: "Set <code class=\"w3-codespan\">h2</code> font-size to <strong>max(1.5rem, 3vw)</strong>", pattern: "h2\\s*\\{[^}]*font-size\\s*:\\s*max\\(\\s*1\\.5rem\\s*,\\s*3vw\\s*\\)", flags: "i", linePattern: "font-size\\s*:\\s*max\\(", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "width\\s*:\\s*400px", flags: "i", msg: "Use <code class='w3-codespan'>width: min(400px, 100%)</code> instead of a fixed width. The min() function picks the smaller value, making it responsive." }
      ]
    }
  ]
};
