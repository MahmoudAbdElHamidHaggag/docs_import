window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "objectposition_focus",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.hero-img</code> object-fit to <strong>cover</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.hero-img</code> object-position to <strong>center top</strong> (focus on the top of the image)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.profile-img</code> object-fit to <strong>cover</strong> and object-position to <strong>80% 20%</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".hero-img {\n" +
        "  width: 100%;\n" +
        "  height: 200px;\n" +
        "  /* object-fit and object-position */\n" +
        "}\n" +
        "\n" +
        ".profile-img {\n" +
        "  width: 150px;\n" +
        "  height: 150px;\n" +
        "  border-radius: 50%;\n" +
        "  /* object-fit and object-position */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<img class=\"hero-img\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Hero\">\n" +
        "<br>\n" +
        "<img class=\"profile-img\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Profile\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".hero-img {\n" +
        "  width: 100%;\n" +
        "  height: 200px;\n" +
        "  object-fit: cover;\n" +
        "  object-position: center top;\n" +
        "}\n" +
        "\n" +
        ".profile-img {\n" +
        "  width: 150px;\n" +
        "  height: 150px;\n" +
        "  border-radius: 50%;\n" +
        "  object-fit: cover;\n" +
        "  object-position: 80% 20%;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<img class=\"hero-img\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Hero\">\n" +
        "<br>\n" +
        "<img class=\"profile-img\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Profile\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasHeroCover", label: "Set <code class=\"w3-codespan\">.hero-img</code> object-fit to <strong>cover</strong>", pattern: "\\.hero-img\\s*\\{[^}]*object-fit\\s*:\\s*cover", flags: "i", linePattern: "object-fit\\s*:\\s*cover", lineFlags: "i" },
        { type: "regex", id: "hasHeroPos", label: "Set <code class=\"w3-codespan\">.hero-img</code> object-position to <strong>center top</strong>", pattern: "\\.hero-img\\s*\\{[^}]*object-position\\s*:\\s*center\\s+top", flags: "i", linePattern: "object-position\\s*:\\s*center\\s+top", lineFlags: "i" },
        { type: "regex", id: "hasProfileCover", label: "Set <code class=\"w3-codespan\">.profile-img</code> object-fit to <strong>cover</strong>", pattern: "\\.profile-img\\s*\\{[^}]*object-fit\\s*:\\s*cover", flags: "i", linePattern: "object-fit\\s*:\\s*cover", lineFlags: "i" },
        { type: "regex", id: "hasProfilePos", label: "Set <code class=\"w3-codespan\">.profile-img</code> object-position to <strong>80% 20%</strong>", pattern: "\\.profile-img\\s*\\{[^}]*object-position\\s*:\\s*80%\\s+20%", flags: "i", linePattern: "object-position\\s*:\\s*80%\\s+20%", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "object-position\\s*:\\s*center\\s*;", flags: "i", msg: "Use <code class='w3-codespan'>object-position: center top</code> for the hero image to focus on the top portion of the image." }
      ]
    }
  ]
};
