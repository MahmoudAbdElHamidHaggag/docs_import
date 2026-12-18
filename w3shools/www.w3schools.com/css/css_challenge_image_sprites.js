window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "sprites_icons",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.icon</code> background-image to <strong>url('https://www.w3schools.com/css/img_navsprites.gif')</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.icon</code> width to <strong>43px</strong> and height to <strong>44px</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.icon-next</code> background-position to <strong>-91px 0</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".icon {\n" +
        "  display: inline-block;\n" +
        "  /* background-image, width, height */\n" +
        "}\n" +
        "\n" +
        ".icon-home {\n" +
        "  background-position: 0 0;\n" +
        "}\n" +
        "\n" +
        ".icon-next {\n" +
        "  /* background-position */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<span class=\"icon icon-home\"></span>\n" +
        "<span class=\"icon icon-next\"></span>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".icon {\n" +
        "  display: inline-block;\n" +
        "  background-image: url('https://www.w3schools.com/css/img_navsprites.gif');\n" +
        "  width: 43px;\n" +
        "  height: 44px;\n" +
        "}\n" +
        "\n" +
        ".icon-home {\n" +
        "  background-position: 0 0;\n" +
        "}\n" +
        "\n" +
        ".icon-next {\n" +
        "  background-position: -91px 0;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<span class=\"icon icon-home\"></span>\n" +
        "<span class=\"icon icon-next\"></span>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBgImg", label: "Set <code class=\"w3-codespan\">.icon</code> background-image", pattern: "\\.icon\\s*\\{[^}]*background-image\\s*:\\s*url", flags: "i", linePattern: "background-image\\s*:\\s*url", lineFlags: "i" },
        { type: "regex", id: "hasWidth", label: "Set <code class=\"w3-codespan\">.icon</code> width to <strong>43px</strong>", pattern: "\\.icon\\s*\\{[^}]*width\\s*:\\s*43px", flags: "i", linePattern: "width\\s*:\\s*43px", lineFlags: "i" },
        { type: "regex", id: "hasHeight", label: "Set <code class=\"w3-codespan\">.icon</code> height to <strong>44px</strong>", pattern: "\\.icon\\s*\\{[^}]*height\\s*:\\s*44px", flags: "i", linePattern: "height\\s*:\\s*44px", lineFlags: "i" },
        { type: "regex", id: "hasNextPos", label: "Set <code class=\"w3-codespan\">.icon-next</code> background-position to <strong>-91px 0</strong>", pattern: "\\.icon-next\\s*\\{[^}]*background-position\\s*:\\s*-91px\\s+0", flags: "i", linePattern: "background-position\\s*:\\s*-91px\\s+0", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "background-position\\s*:\\s*91px", flags: "i", msg: "Use a negative value: <code class='w3-codespan'>background-position: -91px 0</code>. Negative values shift the sprite image to the left to reveal the next icon." }
      ]
    }
  ]
};
