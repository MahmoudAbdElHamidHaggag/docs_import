window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "head_metadata",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;title&gt;</code> element with the text <strong>My First Page</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;meta&gt;</code> element with <code class='w3-codespan'>charset=\"UTF-8\"</code></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;meta&gt;</code> element with <code class='w3-codespan'>name=\"description\"</code> and <code class='w3-codespan'>content=\"A tutorial page\"</code></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;link&gt;</code> element to link an external stylesheet: <strong>styles.css</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<!-- Add metadata here -->\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Hello World</h1>\n" +
        "<p>This is my first page.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<title>My First Page</title>\n" +
        "<meta charset=\"UTF-8\">\n" +
        "<meta name=\"description\" content=\"A tutorial page\">\n" +
        "<link rel=\"stylesheet\" href=\"styles.css\">\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Hello World</h1>\n" +
        "<p>This is my first page.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasTitle", label: "Add a <code class=\"w3-codespan\">&lt;title&gt;</code> with text <strong>My First Page</strong>", pattern: "<title>\\s*My First Page\\s*</title>", flags: "i", linePattern: "<title>", lineFlags: "i" },
        { type: "regex", id: "hasCharset", label: "Add a <code class=\"w3-codespan\">&lt;meta&gt;</code> with <code class=\"w3-codespan\">charset=\"UTF-8\"</code>", pattern: "<meta\\s[^>]*charset\\s*=\\s*[\"']UTF-8[\"']", flags: "i", linePattern: "charset\\s*=\\s*[\"']UTF-8", lineFlags: "i" },
        { type: "regex", id: "hasDescription", label: "Add a <code class=\"w3-codespan\">&lt;meta&gt;</code> with <code class=\"w3-codespan\">name=\"description\"</code> and <code class=\"w3-codespan\">content=\"A tutorial page\"</code>", pattern: "<meta\\s[^>]*name\\s*=\\s*[\"']description[\"'][^>]*content\\s*=\\s*[\"']A tutorial page[\"']", flags: "i", linePattern: "name\\s*=\\s*[\"']description", lineFlags: "i" },
        { type: "regex", id: "hasLink", label: "Add a <code class=\"w3-codespan\">&lt;link&gt;</code> to <strong>styles.css</strong>", pattern: "<link\\s[^>]*rel\\s*=\\s*[\"']stylesheet[\"'][^>]*href\\s*=\\s*[\"']styles\\.css[\"']", flags: "i", linePattern: "href\\s*=\\s*[\"']styles\\.css", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<title>[\\s\\S]*</title>[\\s\\S]*</head>[\\s\\S]*<link", flags: "i", msg: "The <code class='w3-codespan'>&lt;link&gt;</code> element should be inside the <code class='w3-codespan'>&lt;head&gt;</code> section." },
        { pattern: "<body>[\\s\\S]*<title>", flags: "i", msg: "The <code class='w3-codespan'>&lt;title&gt;</code> element belongs in the <code class='w3-codespan'>&lt;head&gt;</code>, not the <code class='w3-codespan'>&lt;body&gt;</code>." }
      ]
    }
  ]
};
