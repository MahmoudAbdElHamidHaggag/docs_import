window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "quotations_elements",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Wrap the quote text in a <code class='w3-codespan'>&lt;blockquote&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>cite</code> attribute to the blockquote with the value <strong>https://www.w3schools.com</strong></li>" +
        "<li style='margin-top:8px'>Wrap the abbreviation <strong>HTML</strong> in an <code class='w3-codespan'>&lt;abbr&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>title</code> attribute to the abbr with the value <strong>Hyper Text Markup Language</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Famous Quotes</h1>\n" +
        "\n" +
        "<p>Here is a quote from W3Schools:</p>\n" +
        "Learning HTML is fun and easy!\n" +
        "\n" +
        "<p>We all love HTML!</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Famous Quotes</h1>\n" +
        "\n" +
        "<p>Here is a quote from W3Schools:</p>\n" +
        "<blockquote cite=\"https://www.w3schools.com\">Learning HTML is fun and easy!</blockquote>\n" +
        "\n" +
        "<p>We all love <abbr title=\"Hyper Text Markup Language\">HTML</abbr>!</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasBlockquote", label: "Wrap the quote in a <code class=\"w3-codespan\">&lt;blockquote&gt;</code> element", pattern: "<blockquote[^>]*>(?:(?!</blockquote>)[\\s\\S])*?Learning(?:(?!</blockquote>)[\\s\\S])*?HTML(?:(?!</blockquote>)[\\s\\S])*?is fun and easy!\\s*</blockquote>", flags: "i", linePattern: "<blockquote", lineFlags: "i" },
        { type: "regex", id: "hasCite", label: "Add <code class=\"w3-codespan\">cite</code> attribute with value <strong>https://www.w3schools.com</strong>", pattern: "<blockquote[^>]*cite\\s*=\\s*[\"']https://www\\.w3schools\\.com[\"']", flags: "i", linePattern: "cite\\s*=", lineFlags: "i" },
        { type: "regex", id: "hasAbbr", label: "Wrap <strong>HTML</strong> in an <code class=\"w3-codespan\">&lt;abbr&gt;</code> element", pattern: "<abbr[^>]*>\\s*HTML\\s*</abbr>", flags: "i", linePattern: "<abbr", lineFlags: "i" },
        { type: "regex", id: "hasTitle", label: "Add <code class=\"w3-codespan\">title</code> attribute with value <strong>Hyper Text Markup Language</strong>", pattern: "<abbr[^>]*title\\s*=\\s*[\"']Hyper Text Markup Language[\"']", flags: "i", linePattern: "title\\s*=", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<q>\\s*Learning", flags: "i", msg: "Use <code class='w3-codespan'>&lt;blockquote&gt;</code> for longer block-level quotes, not <code class='w3-codespan'>&lt;q&gt;</code>." },
        { pattern: "<blockquote>\\s*Learning", flags: "i", msg: "Don't forget to add the <code class='w3-codespan'>cite</code> attribute to the <code class='w3-codespan'>&lt;blockquote&gt;</code> element." }
      ]
    }
  ]
};
