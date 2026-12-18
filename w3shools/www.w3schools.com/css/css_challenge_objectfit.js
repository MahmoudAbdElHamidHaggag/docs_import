window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "objectfit_cover_contain",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.cover</code> object-fit to <strong>cover</strong> (fills the box, may crop)</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.contain</code> object-fit to <strong>contain</strong> (fits inside, may letterbox)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  width: 200px;\n" +
        "  height: 200px;\n" +
        "  border: 2px solid lightgray;\n" +
        "}\n" +
        "\n" +
        ".cover {\n" +
        "  /* object-fit: fills and crops */\n" +
        "}\n" +
        "\n" +
        ".contain {\n" +
        "  /* object-fit: fits inside */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h3>Cover (crops to fill)</h3>\n" +
        "<img class=\"cover\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cover\">\n" +
        "\n" +
        "<h3>Contain (fits inside)</h3>\n" +
        "<img class=\"contain\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Contain\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  width: 200px;\n" +
        "  height: 200px;\n" +
        "  border: 2px solid lightgray;\n" +
        "}\n" +
        "\n" +
        ".cover {\n" +
        "  object-fit: cover;\n" +
        "}\n" +
        "\n" +
        ".contain {\n" +
        "  object-fit: contain;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h3>Cover (crops to fill)</h3>\n" +
        "<img class=\"cover\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cover\">\n" +
        "\n" +
        "<h3>Contain (fits inside)</h3>\n" +
        "<img class=\"contain\" src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Contain\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasCover", label: "Set <code class=\"w3-codespan\">.cover</code> object-fit to <strong>cover</strong>", pattern: "\\.cover\\s*\\{[^}]*object-fit\\s*:\\s*cover", flags: "i", linePattern: "object-fit\\s*:\\s*cover", lineFlags: "i" },
        { type: "regex", id: "hasContain", label: "Set <code class=\"w3-codespan\">.contain</code> object-fit to <strong>contain</strong>", pattern: "\\.contain\\s*\\{[^}]*object-fit\\s*:\\s*contain", flags: "i", linePattern: "object-fit\\s*:\\s*contain", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "object-fit\\s*:\\s*fill", flags: "i", msg: "Use <code class='w3-codespan'>cover</code> or <code class='w3-codespan'>contain</code>. <code class='w3-codespan'>fill</code> stretches the image and distorts it." }
      ]
    }
  ]
};
