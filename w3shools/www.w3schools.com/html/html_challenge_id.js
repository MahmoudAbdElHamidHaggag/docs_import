window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "id_usage",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;style&gt;</code> element in the <code class='w3-codespan'>&lt;head&gt;</code> section</li>" +
        "<li style='margin-top:8px'>Create a style for <strong>#myHeader</strong> with <strong>background-color: lightblue;</strong> and <strong>padding: 40px;</strong></li>" +
        "<li style='margin-top:8px'>Add <code class='w3-codespan'>id=\"myHeader\"</code> to the <code class='w3-codespan'>&lt;h1&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Add a bookmark link that jumps to <strong>#myHeader</strong> with the text <strong>Back to top</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<!-- Add style here -->\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Cities</h1>\n" +
        "\n" +
        "<h2>London</h2>\n" +
        "<p>London is the capital of England.</p>\n" +
        "\n" +
        "<h2>Paris</h2>\n" +
        "<p>Paris is the capital of France.</p>\n" +
        "\n" +
        "<!-- Add a bookmark link here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "#myHeader {\n" +
        "  background-color: lightblue;\n" +
        "  padding: 40px;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1 id=\"myHeader\">My Cities</h1>\n" +
        "\n" +
        "<h2>London</h2>\n" +
        "<p>London is the capital of England.</p>\n" +
        "\n" +
        "<h2>Paris</h2>\n" +
        "<p>Paris is the capital of France.</p>\n" +
        "\n" +
        "<a href=\"#myHeader\">Back to top</a>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyle", label: "Create a style for <strong>#myHeader</strong> with <strong>background-color:lightblue;padding:40px;</strong>", pattern: "#myHeader\\s*\\{[^}]*background-color\\s*:\\s*lightblue[^}]*padding\\s*:\\s*40px", flags: "i", linePattern: "</?style>|#myHeader|background-color|padding|\\}", lineFlags: "i" },
        { type: "regex", id: "hasId", label: "Add <code class=\"w3-codespan\">id=\"myHeader\"</code> to the <code class=\"w3-codespan\">&lt;h1&gt;</code>", pattern: "<h1\\s[^>]*id\\s*=\\s*[\"']myHeader[\"']", flags: "", linePattern: "id\\s*=\\s*[\"']myHeader", lineFlags: "" },
        { type: "regex", id: "hasBookmark", label: "Add a link to <strong>#myHeader</strong> with text <strong>Back to top</strong>", pattern: "<a\\s[^>]*href\\s*=\\s*[\"']#myHeader[\"'][^>]*>\\s*Back to top\\s*</a>", flags: "i", linePattern: "href\\s*=\\s*[\"']#myHeader", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "\\.myHeader\\s*\\{", flags: "", msg: "Use a hash (#) for id selectors, not a period (.). The period is for class selectors." },
        { pattern: "href\\s*=\\s*[\"']myHeader[\"']", flags: "i", msg: "Bookmark links need a hash: <code class='w3-codespan'>href=\"#myHeader\"</code>." }
      ]
    }
  ]
};
