window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "imageshapes_border_clip",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make the avatar circular: set <code class='w3-codespan'>.avatar</code> border-radius to <strong>50%</strong></li>" +
        "<li style='margin-top:8px'>Clip the banner to a polygon: set <code class='w3-codespan'>.banner-img</code> clip-path to <strong>polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".avatar {\n" +
        "  width: 150px;\n" +
        "  height: 150px;\n" +
        "  object-fit: cover;\n" +
        "  /* border-radius: circular */\n" +
        "}\n" +
        "\n" +
        ".banner-img {\n" +
        "  width: 100%;\n" +
        "  height: 200px;\n" +
        "  object-fit: cover;\n" +
        "  /* clip-path: polygon */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<img class=\"avatar\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Avatar\">\n" +
        "<img class=\"banner-img\" src=\"https://www.w3schools.com/css/img_forest.jpg\" alt=\"Banner\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".avatar {\n" +
        "  width: 150px;\n" +
        "  height: 150px;\n" +
        "  object-fit: cover;\n" +
        "  border-radius: 50%;\n" +
        "}\n" +
        "\n" +
        ".banner-img {\n" +
        "  width: 100%;\n" +
        "  height: 200px;\n" +
        "  object-fit: cover;\n" +
        "  clip-path: polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%);\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<img class=\"avatar\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Avatar\">\n" +
        "<img class=\"banner-img\" src=\"https://www.w3schools.com/css/img_forest.jpg\" alt=\"Banner\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasRadius", label: "Set <code class=\"w3-codespan\">.avatar</code> border-radius to <strong>50%</strong>", pattern: "\\.avatar\\s*\\{[^}]*border-radius\\s*:\\s*50%", flags: "i", linePattern: "border-radius\\s*:\\s*50%", lineFlags: "i" },
        { type: "regex", id: "hasClip", label: "Set <code class=\"w3-codespan\">.banner-img</code> clip-path to <strong>polygon(...)</strong>", pattern: "\\.banner-img\\s*\\{[^}]*clip-path\\s*:\\s*polygon\\(", flags: "i", linePattern: "clip-path\\s*:\\s*polygon\\(", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "clip-path\\s*:\\s*circle", flags: "i", msg: "Use <code class='w3-codespan'>border-radius: 50%</code> for the circular avatar. Use <code class='w3-codespan'>clip-path: polygon()</code> for the angled banner shape." }
      ]
    }
  ]
};
