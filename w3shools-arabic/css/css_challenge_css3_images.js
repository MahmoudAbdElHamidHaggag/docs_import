window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "images_responsive_card",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make the <code class='w3-codespan'>img</code> responsive: set max-width to <strong>100%</strong> and height to <strong>auto</strong></li>" +
        "<li style='margin-top:8px'>Add a hover effect to <code class='w3-codespan'>.card</code>: set box-shadow to <strong>0 4px 8px rgba(0,0,0,0.2)</strong></li>" +
        "<li style='margin-top:8px'>Set the <code class='w3-codespan'>.card img</code> border-radius to <strong>5px 5px 0 0</strong> (rounded top corners only)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "img {\n" +
        "  /* responsive: max-width and height */\n" +
        "}\n" +
        "\n" +
        ".card {\n" +
        "  width: 300px;\n" +
        "  transition: box-shadow 0.3s;\n" +
        "}\n" +
        "\n" +
        ".card:hover {\n" +
        "  /* shadow on hover */\n" +
        "}\n" +
        "\n" +
        ".card img {\n" +
        "  /* rounded top corners */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"card\">\n" +
        "  <img src=\"img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "  <div style=\"padding:15px\">\n" +
        "    <h3>Cinque Terre</h3>\n" +
        "    <p>Five beautiful villages on the Italian Riviera.</p>\n" +
        "  </div>\n" +
        "</div>\n" +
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
        ".card {\n" +
        "  width: 300px;\n" +
        "  transition: box-shadow 0.3s;\n" +
        "}\n" +
        "\n" +
        ".card:hover {\n" +
        "  box-shadow: 0 4px 8px rgba(0,0,0,0.2);\n" +
        "}\n" +
        "\n" +
        ".card img {\n" +
        "  border-radius: 5px 5px 0 0;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"card\">\n" +
        "  <img src=\"img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "  <div style=\"padding:15px\">\n" +
        "    <h3>Cinque Terre</h3>\n" +
        "    <p>Five beautiful villages on the Italian Riviera.</p>\n" +
        "  </div>\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMaxWidth", label: "Set <code class=\"w3-codespan\">img</code> max-width to <strong>100%</strong>", pattern: "img\\s*\\{[^}]*max-width\\s*:\\s*100%", flags: "i", linePattern: "max-width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasHeight", label: "Set <code class=\"w3-codespan\">img</code> height to <strong>auto</strong>", pattern: "img\\s*\\{[^}]*height\\s*:\\s*auto", flags: "i", linePattern: "height\\s*:\\s*auto", lineFlags: "i" },
        { type: "regex", id: "hasHoverShadow", label: "Add box-shadow on <code class=\"w3-codespan\">.card:hover</code>", pattern: "\\.card:hover\\s*\\{[^}]*box-shadow\\s*:\\s*0\\s+4px\\s+8px", flags: "i", linePattern: "box-shadow\\s*:\\s*0\\s+4px", lineFlags: "i" },
        { type: "regex", id: "hasImgRadius", label: "Set <code class=\"w3-codespan\">.card img</code> border-radius to <strong>5px 5px 0 0</strong>", pattern: "\\.card\\s+img\\s*\\{[^}]*border-radius\\s*:\\s*5px\\s+5px\\s+0\\s+0", flags: "i", linePattern: "border-radius\\s*:\\s*5px\\s+5px\\s+0\\s+0", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "img\\s*\\{[^}]*width\\s*:\\s*100%", flags: "i", msg: "Use <code class='w3-codespan'>max-width: 100%</code> instead of <code class='w3-codespan'>width: 100%</code> - max-width allows the image to be smaller than its container." }
      ]
    }
  ]
};
