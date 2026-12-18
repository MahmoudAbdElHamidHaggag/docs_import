window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rwd_viewport_meta",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add the viewport <code class='w3-codespan'>&lt;meta&gt;</code> tag in the <code class='w3-codespan'>&lt;head&gt;</code> section (set width to <strong>device-width</strong> and initial-scale to <strong>1.0</strong>)</li>" +
        "<li style='margin-top:8px'>Prevent the image from overflowing: set <code class='w3-codespan'>img</code> max-width to <strong>100%</strong> and height to <strong>auto</strong></li>" +
        "<li style='margin-top:8px'>Make the content area responsive: set <code class='w3-codespan'>.content</code> width to <strong>100%</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<!-- add viewport meta tag here -->\n" +
        "<style>\n" +
        "img {\n" +
        "  /* max-width and height */\n" +
        "}\n" +
        "\n" +
        ".content {\n" +
        "  padding: 20px;\n" +
        "  /* width */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"content\">\n" +
        "  <h1>Responsive Page</h1>\n" +
        "  <p>This page uses the viewport meta tag and relative widths to look good on all devices.</p>\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n" +
        "<style>\n" +
        "img {\n" +
        "  max-width: 100%;\n" +
        "  height: auto;\n" +
        "}\n" +
        "\n" +
        ".content {\n" +
        "  padding: 20px;\n" +
        "  width: 100%;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<div class=\"content\">\n" +
        "  <h1>Responsive Page</h1>\n" +
        "  <p>This page uses the viewport meta tag and relative widths to look good on all devices.</p>\n" +
        "  <img src=\"https://www.w3schools.com/css/img_5terre.jpg\" alt=\"Cinque Terre\">\n" +
        "</div>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasViewport", label: "Add the viewport <code class=\"w3-codespan\">&lt;meta&gt;</code> tag with <strong>width=device-width, initial-scale=1.0</strong>", pattern: "<meta[^>]*name\\s*=\\s*[\"']viewport[\"'][^>]*content\\s*=\\s*[\"']width=device-width,\\s*initial-scale=1\\.0[\"']", flags: "i", linePattern: "<meta[^>]*viewport[^>]*device-width", lineFlags: "i" },
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasImgMaxWidth", label: "Set <code class=\"w3-codespan\">img</code> max-width to <strong>100%</strong>", pattern: "img\\s*\\{[^}]*max-width\\s*:\\s*100%", flags: "i", linePattern: "max-width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasImgHeight", label: "Set <code class=\"w3-codespan\">img</code> height to <strong>auto</strong>", pattern: "img\\s*\\{[^}]*height\\s*:\\s*auto", flags: "i", linePattern: "height\\s*:\\s*auto", lineFlags: "i" },
        { type: "regex", id: "hasContentWidth", label: "Set <code class=\"w3-codespan\">.content</code> width to <strong>100%</strong>", pattern: "\\.content\\s*\\{[^}]*width\\s*:\\s*100%", flags: "i", linePattern: "width\\s*:\\s*100%", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "img\\s*\\{[^}]*width\\s*:\\s*\\d+px", flags: "i", msg: "Avoid fixed pixel widths on images. Use <code class='w3-codespan'>max-width: 100%</code> so the image scales down on smaller screens without overflowing." },
        { pattern: "\\.content\\s*\\{[^}]*width\\s*:\\s*\\d+px", flags: "i", msg: "Use <code class='w3-codespan'>width: 100%</code> instead of a fixed pixel width. Fixed widths can cause horizontal scrolling on small screens." }
      ]
    }
  ]
};
