window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "scripts_basics",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;script&gt;</code> element after the paragraph</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>document.getElementById(\"demo\")</code> to select the paragraph</li>" +
        "<li style='margin-top:8px'>Set its <code class='w3-codespan'>.innerHTML</code> to <strong>\"Hello JavaScript!\"</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;noscript&gt;</code> element with the text <strong>JavaScript is not supported.</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My First JavaScript</h1>\n" +
        "\n" +
        "<p id=\"demo\">This text will change.</p>\n" +
        "\n" +
        "<!-- Add script and noscript here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My First JavaScript</h1>\n" +
        "\n" +
        "<p id=\"demo\">This text will change.</p>\n" +
        "\n" +
        "<script>\n" +
        "document.getElementById(\"demo\").innerHTML = \"Hello JavaScript!\";\n" +
        "</script>\n" +
        "<noscript>JavaScript is not supported.</noscript>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasScript", label: "Add a <code class=\"w3-codespan\">&lt;script&gt;</code> element", pattern: "<script>[\\s\\S]*</script>", flags: "i", linePattern: "</?script>", lineFlags: "i" },
        { type: "regex", id: "hasGetElement", label: "Use <code class=\"w3-codespan\">document.getElementById(\"demo\")</code>", pattern: "<script>[\\s\\S]*document\\.getElementById\\s*\\(\\s*[\"']demo[\"']\\s*\\)[\\s\\S]*</script>", flags: "", linePattern: "getElementById", lineFlags: "" },
        { type: "regex", id: "hasInnerHTML", label: "Set <code class=\"w3-codespan\">.innerHTML</code> to <strong>\"Hello JavaScript!\"</strong>", pattern: "<script>[\\s\\S]*\\.innerHTML\\s*=\\s*[\"']Hello JavaScript![\"'][\\s\\S]*</script>", flags: "", linePattern: "\\.innerHTML", lineFlags: "" },
        { type: "regex", id: "hasNoscript", label: "Add a <code class=\"w3-codespan\">&lt;noscript&gt;</code> with fallback text", pattern: "<noscript>\\s*JavaScript is not supported\\.\\s*</noscript>", flags: "i", linePattern: "<noscript>", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "getElementById\\s*\\(\\s*demo\\s*\\)", flags: "", msg: "The id must be in quotes: <code class='w3-codespan'>getElementById(\"demo\")</code>." },
        { pattern: "\\.innerHtml", flags: "", msg: "JavaScript is case-sensitive. Use <code class='w3-codespan'>.innerHTML</code> (capital H-T-M-L)." }
      ]
    }
  ]
};
