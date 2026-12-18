window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "canvas_setup",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;canvas&gt;</code> element with <code class='w3-codespan'>id=\"myCanvas\"</code>, <code class='w3-codespan'>width=\"200\"</code>, and <code class='w3-codespan'>height=\"100\"</code></li>" +
        "<li style='margin-top:8px'>Add a border: <strong>border:1px solid black;</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;script&gt;</code> that gets the canvas with <code class='w3-codespan'>document.getElementById(\"myCanvas\")</code></li>" +
        "<li style='margin-top:8px'>Get the 2D context with <code class='w3-codespan'>.getContext(\"2d\")</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Canvas</h1>\n" +
        "\n" +
        "<!-- Add canvas element here -->\n" +
        "\n" +
        "<!-- Add script here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Canvas</h1>\n" +
        "\n" +
        "<canvas id=\"myCanvas\" width=\"200\" height=\"100\" style=\"border:1px solid black;\"></canvas>\n" +
        "\n" +
        "<script>\n" +
        "var c = document.getElementById(\"myCanvas\");\n" +
        "var ctx = c.getContext(\"2d\");\n" +
        "</script>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasCanvas", label: "Add a <code class=\"w3-codespan\">&lt;canvas&gt;</code> with <strong>id</strong>, <strong>width</strong>, and <strong>height</strong>", pattern: "<canvas[^>]*id\\s*=\\s*[\"']myCanvas[\"'][^>]*width\\s*=\\s*[\"']200[\"'][^>]*height\\s*=\\s*[\"']100[\"']", flags: "i", linePattern: "</?canvas", lineFlags: "i" },
        { type: "regex", id: "hasBorder", label: "Add a border: <strong>border:1px solid black;</strong>", pattern: "border\\s*:\\s*1px\\s+solid\\s+black", flags: "i", linePattern: "border\\s*:\\s*1px", lineFlags: "i" },
        { type: "regex", id: "hasGetElement", label: "Get the canvas with <code class=\"w3-codespan\">getElementById(\"myCanvas\")</code>", pattern: "<script>[\\s\\S]*getElementById\\s*\\(\\s*[\"']myCanvas[\"']\\s*\\)[\\s\\S]*</script>", flags: "", linePattern: "</?script>|getElementById", lineFlags: "" },
        { type: "regex", id: "hasContext", label: "Get the 2D context with <code class=\"w3-codespan\">.getContext(\"2d\")</code>", pattern: "<script>[\\s\\S]*\\.getContext\\s*\\(\\s*[\"']2d[\"']\\s*\\)[\\s\\S]*</script>", flags: "", linePattern: "</?script>|getContext", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "<svg[^>]*myCanvas", flags: "i", msg: "Use the <code class='w3-codespan'>&lt;canvas&gt;</code> element, not <code class='w3-codespan'>&lt;svg&gt;</code>. Canvas uses JavaScript to draw graphics." },
        { pattern: "getContext\\s*\\(\\s*[\"']3d", flags: "", msg: "Use <code class='w3-codespan'>\"2d\"</code> for the context, not <code class='w3-codespan'>\"3d\"</code>." }
      ]
    }
  ]
};
