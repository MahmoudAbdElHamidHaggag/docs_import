window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rwd_grid_areas",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the universal selector <code class='w3-codespan'>*</code> box-sizing to <strong>border-box</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.grid-container</code> display to <strong>grid</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.grid-container</code> grid-template-areas to: <strong>'header header' 'menu content' 'footer footer'</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>.grid-container</code> gap to <strong>10px</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "* {\n" +
        "  /* box-sizing */\n" +
        "}\n" +
        "\n" +
        ".grid-container {\n" +
        "  /* display, grid-template-areas, gap */\n" +
        "}\n" +
        "\n" +
        ".header { grid-area: header; background-color: purple; color: white; text-align: center; padding: 10px; }\n" +
        ".menu { grid-area: menu; background-color: #33b5e5; color: white; padding: 10px; }\n" +
        ".content { grid-area: content; padding: 10px; }\n" +
        ".footer { grid-area: footer; background-color: #0099cc; color: white; text-align: center; padding: 10px; }\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid-container\">\n" +
        "  <div class=\"header\"><h1>My Page</h1></div>\n" +
        "  <div class=\"menu\">Menu</div>\n" +
        "  <div class=\"content\"><p>Main content goes here.</p></div>\n" +
        "  <div class=\"footer\"><p>Footer</p></div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "* {\n" +
        "  box-sizing: border-box;\n" +
        "}\n" +
        "\n" +
        ".grid-container {\n" +
        "  display: grid;\n" +
        "  grid-template-areas:\n" +
        "  'header header'\n" +
        "  'menu content'\n" +
        "  'footer footer';\n" +
        "  gap: 10px;\n" +
        "}\n" +
        "\n" +
        ".header { grid-area: header; background-color: purple; color: white; text-align: center; padding: 10px; }\n" +
        ".menu { grid-area: menu; background-color: #33b5e5; color: white; padding: 10px; }\n" +
        ".content { grid-area: content; padding: 10px; }\n" +
        ".footer { grid-area: footer; background-color: #0099cc; color: white; text-align: center; padding: 10px; }\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"grid-container\">\n" +
        "  <div class=\"header\"><h1>My Page</h1></div>\n" +
        "  <div class=\"menu\">Menu</div>\n" +
        "  <div class=\"content\"><p>Main content goes here.</p></div>\n" +
        "  <div class=\"footer\"><p>Footer</p></div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasBoxSizing", label: "Set <code class=\"w3-codespan\">*</code> box-sizing to <strong>border-box</strong>", pattern: "\\*\\s*\\{[^}]*box-sizing\\s*:\\s*border-box", flags: "", linePattern: "box-sizing\\s*:\\s*border-box", lineFlags: "i" },
        { type: "regex", id: "hasGrid", label: "Set <code class=\"w3-codespan\">.grid-container</code> display to <strong>grid</strong>", pattern: "\\.grid-container\\s*\\{[^}]*display\\s*:\\s*grid", flags: "i", linePattern: "display\\s*:\\s*grid", lineFlags: "i" },
        { type: "regex", id: "hasAreas", label: "Set <code class=\"w3-codespan\">.grid-container</code> grid-template-areas to <strong>'header header' 'menu content' 'footer footer'</strong>", pattern: "\\.grid-container\\s*\\{[^}]*grid-template-areas\\s*:[^;]*header\\s+header[^;]*menu\\s+content[^;]*footer\\s+footer\\s*['\"]\\s*[;}]", flags: "is", linePattern: "grid-template-areas", lineFlags: "i" },
        { type: "regex", id: "hasGap", label: "Set <code class=\"w3-codespan\">.grid-container</code> gap to <strong>10px</strong>", pattern: "\\.grid-container\\s*\\{[^}]*gap\\s*:\\s*10px", flags: "i", linePattern: "gap\\s*:\\s*10px", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "float\\s*:", flags: "i", msg: "This layout uses <code class='w3-codespan'>display: grid</code> with <code class='w3-codespan'>grid-template-areas</code> instead of floats." }
      ]
    }
  ]
};
