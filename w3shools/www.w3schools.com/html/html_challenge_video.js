window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "video_embed",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;video&gt;</code> element with <code class='w3-codespan'>width=\"320\"</code> and <code class='w3-codespan'>height=\"240\"</code></li>" +
        "<li style='margin-top:8px'>Add the <code class='w3-codespan'>controls</code> attribute</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;source&gt;</code> with <code class='w3-codespan'>src=\"movie.mp4\"</code> and <code class='w3-codespan'>type=\"video/mp4\"</code></li>" +
        "<li style='margin-top:8px'>Add fallback text: <strong>Your browser does not support the video tag.</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Video</h1>\n" +
        "\n" +
        "<!-- Add video here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Video</h1>\n" +
        "\n" +
        "<video width=\"320\" height=\"240\" controls>\n" +
        "  <source src=\"movie.mp4\" type=\"video/mp4\">\n" +
        "  Your browser does not support the video tag.\n" +
        "</video>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasVideo", label: "Add a <code class=\"w3-codespan\">&lt;video&gt;</code> element with <strong>width</strong> and <strong>height</strong>", pattern: "<video[^>]*width\\s*=\\s*[\"']320[\"'][^>]*height\\s*=\\s*[\"']240[\"']", flags: "i", linePattern: "</?video", lineFlags: "i" },
        { type: "regex", id: "hasControls", label: "Add the <code class=\"w3-codespan\">controls</code> attribute", pattern: "<video[^>]*\\scontrols[\\s>]", flags: "i", linePattern: "controls", lineFlags: "i" },
        { type: "regex", id: "hasSource", label: "Add a <code class=\"w3-codespan\">&lt;source&gt;</code> with <strong>movie.mp4</strong>", pattern: "<video[\\s\\S]*<source[^>]*src\\s*=\\s*[\"']movie\\.mp4[\"'][^>]*type\\s*=\\s*[\"']video/mp4[\"'][\\s\\S]*</video>", flags: "i", linePattern: "<source", lineFlags: "i" },
        { type: "regex", id: "hasFallback", label: "Add fallback text for unsupported browsers", pattern: "<video[\\s\\S]*Your browser does not support the video tag\\.[\\s\\S]*</video>", flags: "i", linePattern: "Your browser does not support", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<img[^>]*movie\\.mp4", flags: "i", msg: "Use the <code class='w3-codespan'>&lt;video&gt;</code> element to embed video, not <code class='w3-codespan'>&lt;img&gt;</code>." },
        { pattern: "<video[^>]*src\\s*=", flags: "i", msg: "Use a <code class='w3-codespan'>&lt;source&gt;</code> child element instead of the <code class='w3-codespan'>src</code> attribute on <code class='w3-codespan'>&lt;video&gt;</code>." }
      ]
    }
  ]
};
