window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "links_syntax",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make the text <strong>Visit W3Schools</strong> a link to <strong>https://www.w3schools.com</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>target</code> attribute to open the link in a new tab</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>title</code> attribute with the value <strong>Go to W3Schools</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>HTML Links</h1>\n" +
        "\n" +
        "<p>Visit W3Schools</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>HTML Links</h1>\n" +
        "\n" +
        "<p><a href=\"https://www.w3schools.com\" target=\"_blank\" title=\"Go to W3Schools\">Visit W3Schools</a></p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasLink", label: "Make <strong>Visit W3Schools</strong> a link to <strong>https://www.w3schools.com</strong>", pattern: "<a\\s[^>]*href\\s*=\\s*[\"']https://www\\.w3schools\\.com/?[\"'][^>]*>\\s*Visit W3Schools\\s*</a>", flags: "i", linePattern: "<a\\s[^>]*href", lineFlags: "i" },
        { type: "regex", id: "hasTarget", label: "Add <code class=\"w3-codespan\">target=\"_blank\"</code> to open in a new tab", pattern: "<a\\s[^>]*target\\s*=\\s*[\"']_blank[\"']", flags: "i", linePattern: "target\\s*=\\s*[\"']_blank", lineFlags: "i" },
        { type: "regex", id: "hasTitle", label: "Add <code class=\"w3-codespan\">title</code> attribute with value <strong>Go to W3Schools</strong>", pattern: "<a\\s[^>]*title\\s*=\\s*[\"']Go to W3Schools[\"']", flags: "i", linePattern: "title\\s*=\\s*[\"']Go to W3Schools", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<a>\\s*Visit", flags: "i", msg: "The <code class='w3-codespan'>&lt;a&gt;</code> tag needs an <code class='w3-codespan'>href</code> attribute to specify the link destination." },
        { pattern: "href\\s*=\\s*[\"']w3schools\\.com", flags: "i", msg: "Use the full URL including the protocol: <code class='w3-codespan'>https://www.w3schools.com</code>." }
      ]
    }
  ]
};
