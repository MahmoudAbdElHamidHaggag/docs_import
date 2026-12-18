window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "form_styling_button",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Style <code class='w3-codespan'>input[type=text]</code>: set width to <strong>100%</strong>, padding to <strong>12px</strong>, and box-sizing to <strong>border-box</strong></li>" +
        "<li style='margin-top:8px'>Style <code class='w3-codespan'>input[type=submit]</code>: set background-color to <strong>#04AA6D</strong>, color to <strong>white</strong>, and border to <strong>none</strong></li>" +
        "<li style='margin-top:8px'>On hover (<code class='w3-codespan'>input[type=submit]:hover</code>), set background-color to <strong>#059862</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "input[type=text] {\n" +
        "  margin: 8px 0;\n" +
        "  /* width, padding, box-sizing */\n" +
        "}\n" +
        "\n" +
        "input[type=submit] {\n" +
        "  padding: 12px 20px;\n" +
        "  cursor: pointer;\n" +
        "  /* background-color, color, border */\n" +
        "}\n" +
        "\n" +
        "/* hover state */\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<form>\n" +
        "  <label>First Name</label><br>\n" +
        "  <input type=\"text\" placeholder=\"Enter first name\"><br>\n" +
        "  <label>Last Name</label><br>\n" +
        "  <input type=\"text\" placeholder=\"Enter last name\"><br>\n" +
        "  <input type=\"submit\" value=\"Submit\">\n" +
        "</form>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "input[type=text] {\n" +
        "  margin: 8px 0;\n" +
        "  width: 100%;\n" +
        "  padding: 12px;\n" +
        "  box-sizing: border-box;\n" +
        "}\n" +
        "\n" +
        "input[type=submit] {\n" +
        "  padding: 12px 20px;\n" +
        "  cursor: pointer;\n" +
        "  background-color: #04AA6D;\n" +
        "  color: white;\n" +
        "  border: none;\n" +
        "}\n" +
        "\n" +
        "input[type=submit]:hover {\n" +
        "  background-color: #059862;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<form>\n" +
        "  <label>First Name</label><br>\n" +
        "  <input type=\"text\" placeholder=\"Enter first name\"><br>\n" +
        "  <label>Last Name</label><br>\n" +
        "  <input type=\"text\" placeholder=\"Enter last name\"><br>\n" +
        "  <input type=\"submit\" value=\"Submit\">\n" +
        "</form>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasInputWidth", label: "Set <code class=\"w3-codespan\">input[type=text]</code> width to <strong>100%</strong>", pattern: "input\\[type=text\\]\\s*\\{[^}]*width\\s*:\\s*100%", flags: "i", linePattern: "width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasBoxSizing", label: "Set box-sizing to <strong>border-box</strong>", pattern: "input\\[type=text\\]\\s*\\{[^}]*box-sizing\\s*:\\s*border-box", flags: "i", linePattern: "box-sizing\\s*:\\s*border-box", lineFlags: "i" },
        { type: "regex", id: "hasSubmitBg", label: "Set submit background-color to <strong>#04AA6D</strong>", pattern: "input\\[type=submit\\]\\s*\\{[^}]*background-color\\s*:\\s*#04AA6D", flags: "i", linePattern: "background-color\\s*:\\s*#04AA6D", lineFlags: "i" },
        { type: "regex", id: "hasSubmitColor", label: "Set submit color to <strong>white</strong>", pattern: "input\\[type=submit\\]\\s*\\{[^}]*color\\s*:\\s*white", flags: "i", linePattern: "color\\s*:\\s*white", lineFlags: "i" },
        { type: "regex", id: "hasHoverBg", label: "On hover, set background-color to <strong>#059862</strong>", pattern: "input\\[type=submit\\]:hover\\s*\\{[^}]*background-color\\s*:\\s*#059862", flags: "i", linePattern: "input\\[type=submit\\]:hover|background-color\\s*:\\s*#059862", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "input\\[type=text\\]\\s*\\{[^}]*width\\s*:\\s*100%[^}]*(?!box-sizing)", flags: "i", msg: "When using <code class='w3-codespan'>width: 100%</code> with padding, add <code class='w3-codespan'>box-sizing: border-box</code> so the padding is included in the total width." }
      ]
    }
  ]
};
