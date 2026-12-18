window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "iframes_embed",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>&lt;iframe&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>src</code> to <strong>demo_iframe.htm</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>height</code> to <strong>300</strong> and <code class='w3-codespan'>width</code> to <strong>400</strong></li>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>title</code> to <strong>W3Schools</strong></li>" +
        "<li style='margin-top:8px'>Remove the border using <code class='w3-codespan'>style=\"border:none;\"</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>HTML Iframes</h1>\n" +
        "\n" +
        "<!-- Add an iframe here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>HTML Iframes</h1>\n" +
        "\n" +
        "<iframe src=\"demo_iframe.htm\" height=\"300\" width=\"400\" title=\"W3Schools\" style=\"border:none;\"></iframe>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasIframe", label: "Add an <code class=\"w3-codespan\">&lt;iframe&gt;</code> element", pattern: "<iframe\\s", flags: "i", linePattern: "<iframe\\s", lineFlags: "i" },
        { type: "regex", id: "hasSrc", label: "Set <code class=\"w3-codespan\">src</code> to <strong>demo_iframe.htm</strong>", pattern: "<iframe\\s[^>]*src\\s*=\\s*[\"']demo_iframe\\.htm[\"']", flags: "i", linePattern: "src\\s*=\\s*[\"']demo_iframe\\.htm", lineFlags: "i" },
        { type: "regex", id: "hasSize", label: "Set <code class=\"w3-codespan\">height</code> to <strong>300</strong> and <code class=\"w3-codespan\">width</code> to <strong>400</strong>", pattern: "<iframe\\s[^>]*height\\s*=\\s*[\"']300[\"']", flags: "i", linePattern: "height\\s*=\\s*[\"']300", lineFlags: "i" },
        { type: "regex", id: "hasTitle", label: "Set <code class=\"w3-codespan\">title</code> to <strong>W3Schools</strong>", pattern: "<iframe\\s[^>]*title\\s*=\\s*[\"']W3Schools[\"']", flags: "i", linePattern: "title\\s*=\\s*[\"']W3Schools", lineFlags: "i" },
        { type: "regex", id: "hasNoBorder", label: "Remove the border with <code class=\"w3-codespan\">style=\"border:none;\"</code>", pattern: "<iframe\\s[^>]*style\\s*=\\s*[\"'][^\"']*border\\s*:\\s*none", flags: "i", linePattern: "border\\s*:\\s*none", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<iframe\\s(?![^>]*title\\s*=)[^>]*>", flags: "i", msg: "Always include a <code class='w3-codespan'>title</code> attribute for accessibility - screen readers use it to describe the iframe content." }
      ]
    }
  ]
};
