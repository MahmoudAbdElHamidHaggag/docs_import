window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "outline_styles_offset",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.solid</code> outline-style to <strong>solid</strong> and outline-color to <strong>#04AA6D</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.dashed</code> outline using the shorthand: <strong>3px dashed red</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>.offset</code> rule: set outline to <strong>3px solid dimgray</strong> and outline-offset to <strong>10px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".box {\n" +
        "  padding: 15px;\n" +
        "  margin: 25px;\n" +
        "  border: 1px solid lightgray;\n" +
        "  outline-width: 3px;\n" +
        "}\n" +
        "\n" +
        ".solid {\n" +
        "  /* outline-style and outline-color */\n" +
        "}\n" +
        "\n" +
        ".dashed {\n" +
        "  /* outline shorthand */\n" +
        "}\n" +
        "\n" +
        "/* add .offset rule: outline + outline-offset */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"box solid\">Solid green outline (individual properties)</div>\n" +
        "<div class=\"box dashed\">Dashed red outline (shorthand)</div>\n" +
        "<div class=\"box offset\">Outline with 10px offset from border</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        ".box {\n" +
        "  padding: 15px;\n" +
        "  margin: 25px;\n" +
        "  border: 1px solid lightgray;\n" +
        "  outline-width: 3px;\n" +
        "}\n" +
        "\n" +
        ".solid {\n" +
        "  outline-style: solid;\n" +
        "  outline-color: #04AA6D;\n" +
        "}\n" +
        "\n" +
        ".dashed {\n" +
        "  outline: 3px dashed red;\n" +
        "}\n" +
        "\n" +
        ".offset {\n" +
        "  outline: 3px solid dimgray;\n" +
        "  outline-offset: 10px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"box solid\">Solid green outline (individual properties)</div>\n" +
        "<div class=\"box dashed\">Dashed red outline (shorthand)</div>\n" +
        "<div class=\"box offset\">Outline with 10px offset from border</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasSolidStyle", label: "Set <code class=\"w3-codespan\">.solid</code> outline-style to <strong>solid</strong>", pattern: "\\.solid\\s*\\{[^}]*outline-style\\s*:\\s*solid", flags: "i", linePattern: "outline-style\\s*:\\s*solid", lineFlags: "i" },
        { type: "regex", id: "hasSolidColor", label: "Set <code class=\"w3-codespan\">.solid</code> outline-color to <strong>#04AA6D</strong>", pattern: "\\.solid\\s*\\{[^}]*outline-color\\s*:\\s*#04AA6D", flags: "i", linePattern: "outline-color\\s*:\\s*#04AA6D", lineFlags: "i" },
        { type: "regex", id: "hasDashed", label: "Set <code class=\"w3-codespan\">.dashed</code> outline to <strong>3px dashed red</strong>", pattern: "\\.dashed\\s*\\{[^}]*outline\\s*:\\s*3px\\s+dashed\\s+red", flags: "i", linePattern: "outline\\s*:\\s*3px\\s+dashed\\s+red", lineFlags: "i" },
        { type: "regex", id: "hasOffsetOutline", label: "Add <code class=\"w3-codespan\">.offset</code> outline <strong>3px solid dimgray</strong>", pattern: "\\.offset\\s*\\{[^}]*outline\\s*:\\s*3px\\s+solid\\s+dimgray", flags: "i", linePattern: "^\\.offset|outline\\s*:\\s*3px\\s+solid\\s+dimgray", lineFlags: "i", lineScope: "^\\.offset\\s*\\{" },
        { type: "regex", id: "hasOffsetVal", label: "Set <code class=\"w3-codespan\">.offset</code> outline-offset to <strong>10px</strong>", pattern: "\\.offset\\s*\\{[^}]*outline-offset\\s*:\\s*10px", flags: "i", linePattern: "^\\.offset|outline-offset\\s*:\\s*10px", lineFlags: "i", lineScope: "^\\.offset\\s*\\{" }
      ],
      commonMistakes: [
        { pattern: "border\\s*:.*dashed", flags: "i", msg: "Use <code class='w3-codespan'>outline</code>, not <code class='w3-codespan'>border</code>. Outlines are drawn outside the border and don't affect layout." }
      ]
    }
  ]
};
