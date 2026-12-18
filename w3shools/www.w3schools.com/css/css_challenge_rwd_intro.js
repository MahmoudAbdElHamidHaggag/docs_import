window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rwd_intro_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.wrapper</code> max-width to <strong>960px</strong> and margin to <strong>0 auto</strong></li>" +
        "<li style='margin-top:8px'>Make images responsive: set <code class='w3-codespan'>img</code> max-width to <strong>100%</strong> and height to <strong>auto</strong></li>" +
        "<li style='margin-top:8px'>Use relative font sizing: set <code class='w3-codespan'>h1</code> font-size to <strong>2.5vw</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n" +
        "<style>\n" +
        ".wrapper {\n" +
        "  padding: 0 15px;\n" +
        "  /* max-width, margin */\n" +
        "}\n" +
        "\n" +
        "img {\n" +
        "  /* max-width, height */\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  /* font-size in vw */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"wrapper\">\n" +
        "  <h1>Responsive Web Design</h1>\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Landscape\">\n" +
        "  <p>Resize the browser to see the responsive effect.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n" +
        "<style>\n" +
        ".wrapper {\n" +
        "  padding: 0 15px;\n" +
        "  max-width: 960px;\n" +
        "  margin: 0 auto;\n" +
        "}\n" +
        "\n" +
        "img {\n" +
        "  max-width: 100%;\n" +
        "  height: auto;\n" +
        "}\n" +
        "\n" +
        "h1 {\n" +
        "  font-size: 2.5vw;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"wrapper\">\n" +
        "  <h1>Responsive Web Design</h1>\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Landscape\">\n" +
        "  <p>Resize the browser to see the responsive effect.</p>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMaxW", label: "Set <code class=\"w3-codespan\">.wrapper</code> max-width to <strong>960px</strong>", pattern: "\\.wrapper\\s*\\{[^}]*max-width\\s*:\\s*960px", flags: "i", linePattern: "max-width\\s*:\\s*960px", lineFlags: "i" },
        { type: "regex", id: "hasMargin", label: "Set margin to <strong>0 auto</strong>", pattern: "\\.wrapper\\s*\\{[^}]*margin\\s*:\\s*0\\s+auto", flags: "i", linePattern: "margin\\s*:\\s*0\\s+auto", lineFlags: "i" },
        { type: "regex", id: "hasImgMax", label: "Set <code class=\"w3-codespan\">img</code> max-width to <strong>100%</strong>", pattern: "img\\s*\\{[^}]*max-width\\s*:\\s*100%", flags: "i", linePattern: "max-width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasImgH", label: "Set <code class=\"w3-codespan\">img</code> height to <strong>auto</strong>", pattern: "img\\s*\\{[^}]*height\\s*:\\s*auto", flags: "i", linePattern: "height\\s*:\\s*auto", lineFlags: "i" },
        { type: "regex", id: "hasVw", label: "Set <code class=\"w3-codespan\">h1</code> font-size to <strong>2.5vw</strong>", pattern: "h1\\s*\\{[^}]*font-size\\s*:\\s*2\\.5vw", flags: "i", linePattern: "font-size\\s*:\\s*2\\.5vw", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "width\\s*:\\s*100%", flags: "i", msg: "Use <code class='w3-codespan'>max-width: 100%</code> for images, not <code class='w3-codespan'>width: 100%</code>. max-width prevents the image from exceeding its natural size." }
      ]
    }
  ]
};
