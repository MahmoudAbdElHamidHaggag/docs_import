window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "border_styles",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>p.solid</code> a <strong>solid</strong> border style</li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>p.dashed</code> a <strong>dashed</strong> border style</li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>p.thick</code> a border using the shorthand: <strong>3px solid red</strong></li>" +
        "<li style='margin-top:8px'>Give <code class='w3-codespan'>p.rounded</code> a <strong>solid</strong> border and a border-radius of <strong>5px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "p.solid {\n" +
        "  /* solid border */\n" +
        "}\n" +
        "\n" +
        "p.dashed {\n" +
        "  /* dashed border */\n" +
        "}\n" +
        "\n" +
        "p.thick {\n" +
        "  /* shorthand border */\n" +
        "}\n" +
        "\n" +
        "p.rounded {\n" +
        "  /* solid border + border-radius */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p class=\"solid\">A solid border.</p>\n" +
        "<p class=\"dashed\">A dashed border.</p>\n" +
        "<p class=\"thick\">A thick red border.</p>\n" +
        "<p class=\"rounded\">A rounded border.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "p.solid {\n" +
        "  border-style: solid;\n" +
        "}\n" +
        "\n" +
        "p.dashed {\n" +
        "  border-style: dashed;\n" +
        "}\n" +
        "\n" +
        "p.thick {\n" +
        "  border: 3px solid red;\n" +
        "}\n" +
        "\n" +
        "p.rounded {\n" +
        "  border-style: solid;\n" +
        "  border-radius: 5px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<p class=\"solid\">A solid border.</p>\n" +
        "<p class=\"dashed\">A dashed border.</p>\n" +
        "<p class=\"thick\">A thick red border.</p>\n" +
        "<p class=\"rounded\">A rounded border.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasSolid", label: "Give <code class=\"w3-codespan\">p.solid</code> a <strong>solid</strong> border", pattern: "p\\.solid\\s*\\{[^}]*border-style\\s*:\\s*solid", flags: "i", linePattern: "border-style\\s*:\\s*solid", lineFlags: "i" },
        { type: "regex", id: "hasDashed", label: "Give <code class=\"w3-codespan\">p.dashed</code> a <strong>dashed</strong> border", pattern: "p\\.dashed\\s*\\{[^}]*border-style\\s*:\\s*dashed", flags: "i", linePattern: "border-style\\s*:\\s*dashed", lineFlags: "i" },
        { type: "regex", id: "hasShorthand", label: "Give <code class=\"w3-codespan\">p.thick</code> a shorthand border: <strong>3px solid red</strong>", pattern: "p\\.thick\\s*\\{[^}]*border\\s*:\\s*3px\\s+solid\\s+red", flags: "i", linePattern: "border\\s*:\\s*3px", lineFlags: "i" },
        { type: "regex", id: "hasRadius", label: "Give <code class=\"w3-codespan\">p.rounded</code> a border-radius of <strong>5px</strong>", pattern: "p\\.rounded\\s*\\{[^}]*border-radius\\s*:\\s*5px", flags: "i", linePattern: "border-radius\\s*:\\s*5px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "border-width\\s*:\\s*3px[^}]*border-style\\s*:\\s*solid[^}]*border-color\\s*:\\s*red", flags: "i", msg: "For <code class='w3-codespan'>p.thick</code>, use the shorthand <code class='w3-codespan'>border: 3px solid red</code> instead of separate properties." }
      ]
    }
  ]
};
