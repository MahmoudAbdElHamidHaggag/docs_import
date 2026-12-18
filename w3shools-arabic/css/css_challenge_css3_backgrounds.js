window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "bg_size_origin",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>#hero</code> background-size to <strong>cover</strong> so the image fills the entire area</li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>#hero</code> background-origin to <strong>border-box</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>#card</code> background-size to <strong>contain</strong> so the image fits without cropping</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "#hero {\n" +
        "  background-image: url('img_5terre.jpg');\n" +
        "  background-repeat: no-repeat;\n" +
        "  height: 200px;\n" +
        "  border: 10px dashed black;\n" +
        "  padding: 20px;\n" +
        "  color: white;\n" +
        "  /* background-size and background-origin */\n" +
        "}\n" +
        "\n" +
        "#card {\n" +
        "  background-image: url('img_5terre.jpg');\n" +
        "  background-repeat: no-repeat;\n" +
        "  height: 200px;\n" +
        "  border: 1px solid silver;\n" +
        "  /* background-size */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"hero\">Hero Section (cover)</div>\n" +
        "<div id=\"card\">Card (contain)</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "#hero {\n" +
        "  background-image: url('img_5terre.jpg');\n" +
        "  background-repeat: no-repeat;\n" +
        "  height: 200px;\n" +
        "  border: 10px dashed black;\n" +
        "  padding: 20px;\n" +
        "  color: white;\n" +
        "  background-size: cover;\n" +
        "  background-origin: border-box;\n" +
        "}\n" +
        "\n" +
        "#card {\n" +
        "  background-image: url('img_5terre.jpg');\n" +
        "  background-repeat: no-repeat;\n" +
        "  height: 200px;\n" +
        "  border: 1px solid silver;\n" +
        "  background-size: contain;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div id=\"hero\">Hero Section (cover)</div>\n" +
        "<div id=\"card\">Card (contain)</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasCover", label: "Set <code class=\"w3-codespan\">#hero</code> background-size to <strong>cover</strong>", pattern: "#hero\\s*\\{[^}]*background-size\\s*:\\s*cover", flags: "i", linePattern: "background-size\\s*:\\s*cover", lineFlags: "i" },
        { type: "regex", id: "hasOrigin", label: "Set <code class=\"w3-codespan\">#hero</code> background-origin to <strong>border-box</strong>", pattern: "#hero\\s*\\{[^}]*background-origin\\s*:\\s*border-box", flags: "i", linePattern: "background-origin\\s*:\\s*border-box", lineFlags: "i" },
        { type: "regex", id: "hasContain", label: "Set <code class=\"w3-codespan\">#card</code> background-size to <strong>contain</strong>", pattern: "#card\\s*\\{[^}]*background-size\\s*:\\s*contain", flags: "i", linePattern: "background-size\\s*:\\s*contain", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "#card\\s*\\{[^}]*background-size\\s*:\\s*cover", flags: "i", msg: "The card should use <code class='w3-codespan'>contain</code> (fits without cropping), not <code class='w3-codespan'>cover</code> (fills and may crop)." }
      ]
    }
  ]
};
