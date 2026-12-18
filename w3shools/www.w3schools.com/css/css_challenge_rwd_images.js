window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rwd_images_responsive_bg",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make all images responsive: set <code class='w3-codespan'>img</code> max-width to <strong>100%</strong> and height to <strong>auto</strong></li>" +
        "<li style='margin-top:8px'>Make the hero background responsive: set <code class='w3-codespan'>.hero</code> background-size to <strong>cover</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.hero</code> background-position to <strong>center</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  /* max-width, height */\n" +
        "}\n" +
        "\n" +
        ".hero {\n" +
        "  background-image: url('https://www.w3schools.com/css/img_5terre.jpg');\n" +
        "  height: 300px;\n" +
        "  /* background-size, background-position */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"hero\"></div>\n" +
        "<h2>Responsive Images</h2>\n" +
        "<img src=\"https://www.w3schools.com/css/img_forest.jpg\" alt=\"Forest\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  max-width: 100%;\n" +
        "  height: auto;\n" +
        "}\n" +
        "\n" +
        ".hero {\n" +
        "  background-image: url('https://www.w3schools.com/css/img_5terre.jpg');\n" +
        "  height: 300px;\n" +
        "  background-size: cover;\n" +
        "  background-position: center;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"hero\"></div>\n" +
        "<h2>Responsive Images</h2>\n" +
        "<img src=\"https://www.w3schools.com/css/img_forest.jpg\" alt=\"Forest\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMaxW", label: "Set <code class=\"w3-codespan\">img</code> max-width to <strong>100%</strong>", pattern: "img\\s*\\{[^}]*max-width\\s*:\\s*100%", flags: "i", linePattern: "max-width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasAutoH", label: "Set <code class=\"w3-codespan\">img</code> height to <strong>auto</strong>", pattern: "img\\s*\\{[^}]*height\\s*:\\s*auto", flags: "i", linePattern: "height\\s*:\\s*auto", lineFlags: "i" },
        { type: "regex", id: "hasBgSize", label: "Set <code class=\"w3-codespan\">.hero</code> background-size to <strong>cover</strong>", pattern: "\\.hero\\s*\\{[^}]*background-size\\s*:\\s*cover", flags: "i", linePattern: "background-size\\s*:\\s*cover", lineFlags: "i" },
        { type: "regex", id: "hasBgPos", label: "Set background-position to <strong>center</strong>", pattern: "\\.hero\\s*\\{[^}]*background-position\\s*:\\s*center", flags: "i", linePattern: "background-position\\s*:\\s*center", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "img\\s*\\{[^}]*width\\s*:\\s*100%", flags: "i", msg: "Use <code class='w3-codespan'>max-width: 100%</code> instead of <code class='w3-codespan'>width: 100%</code>. max-width allows the image to shrink but never exceed its natural size." }
      ]
    }
  ]
};
