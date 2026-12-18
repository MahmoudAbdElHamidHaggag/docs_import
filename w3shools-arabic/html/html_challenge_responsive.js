window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "responsive_viewport",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add the viewport <code class='w3-codespan'>&lt;meta&gt;</code> tag in the <code class='w3-codespan'>&lt;head&gt;</code> with <code class='w3-codespan'>name=\"viewport\"</code> and <code class='w3-codespan'>content=\"width=device-width, initial-scale=1.0\"</code></li>" +
        "<li style='margin-top:8px'>Make the image responsive by setting its <code class='w3-codespan'>style</code> to <strong>max-width:100%;height:auto;</strong></li>" +
        "<li style='margin-top:8px'>Make the text in <code class='w3-codespan'>&lt;h1&gt;</code> scale with the viewport by setting its <code class='w3-codespan'>style</code> to <strong>font-size:5vw;</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<!-- Add viewport meta tag here -->\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Welcome to My Page</h1>\n" +
        "\n" +
        "<img src=\"img_girl.jpg\" alt=\"Girl in a jacket\">\n" +
        "\n" +
        "<p>Resize the browser window to see the responsive effect.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1 style=\"font-size:5vw;\">Welcome to My Page</h1>\n" +
        "\n" +
        "<img src=\"img_girl.jpg\" alt=\"Girl in a jacket\" style=\"max-width:100%;height:auto;\">\n" +
        "\n" +
        "<p>Resize the browser window to see the responsive effect.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasViewport", label: "Add the viewport <code class=\"w3-codespan\">&lt;meta&gt;</code> tag", pattern: "<meta\\s[^>]*name\\s*=\\s*[\"']viewport[\"'][^>]*content\\s*=\\s*[\"']width=device-width,\\s*initial-scale=1\\.0[\"']", flags: "i", linePattern: "name\\s*=\\s*[\"']viewport", lineFlags: "i" },
        { type: "regex", id: "hasResponsiveImg", label: "Make the image responsive with <strong>max-width:100%</strong>", pattern: "<img\\s[^>]*style\\s*=\\s*[\"'][^\"']*max-width\\s*:\\s*100%", flags: "i", linePattern: "max-width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasVwText", label: "Set the heading to <strong>font-size:5vw</strong>", pattern: "<h1\\s[^>]*style\\s*=\\s*[\"'][^\"']*font-size\\s*:\\s*5vw", flags: "i", linePattern: "font-size\\s*:\\s*5vw", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<body>[\\s\\S]*<meta[^>]*viewport", flags: "i", msg: "The viewport <code class='w3-codespan'>&lt;meta&gt;</code> tag belongs in the <code class='w3-codespan'>&lt;head&gt;</code>, not the <code class='w3-codespan'>&lt;body&gt;</code>." },
        { pattern: "width\\s*:\\s*100%[^\"']*height\\s*:\\s*auto", flags: "i", msg: "Use <code class='w3-codespan'>max-width:100%</code> instead of <code class='w3-codespan'>width:100%</code> so the image never scales larger than its original size." }
      ]
    }
  ]
};
