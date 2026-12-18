window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "filepaths_types",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>The first image <strong>picture.jpg</strong> is in the <strong>images</strong> folder (same level) - use a relative path</li>" +
        "<li style='margin-top:8px'>The second image uses an absolute URL from <strong>https://www.w3schools.com/images/picture.jpg</strong></li>" +
        "<li style='margin-top:8px'>The stylesheet <strong>mystyle.css</strong> is in the root <strong>/css/</strong> folder - use a root-relative path</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "  <link rel=\"stylesheet\" href=\"FIX_THIS_PATH\">\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>File Paths</h1>\n" +
        "\n" +
        "<img src=\"FIX_THIS_PATH\" alt=\"Local image\">\n" +
        "<img src=\"FIX_THIS_PATH\" alt=\"Remote image\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "  <link rel=\"stylesheet\" href=\"/css/mystyle.css\">\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h1>File Paths</h1>\n" +
        "\n" +
        "<img src=\"images/picture.jpg\" alt=\"Local image\">\n" +
        "<img src=\"https://www.w3schools.com/images/picture.jpg\" alt=\"Remote image\">\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasRelative", label: "Use a relative path <strong>images/picture.jpg</strong> for the local image", pattern: "<img\\s[^>]*src\\s*=\\s*[\"']images/picture\\.jpg[\"']", flags: "i", linePattern: "src\\s*=\\s*[\"']images/picture\\.jpg", lineFlags: "i" },
        { type: "regex", id: "hasAbsolute", label: "Use the absolute URL for the remote image", pattern: "<img\\s[^>]*src\\s*=\\s*[\"']https://www\\.w3schools\\.com/images/picture\\.jpg[\"']", flags: "i", linePattern: "src\\s*=\\s*[\"']https://", lineFlags: "i" },
        { type: "regex", id: "hasRootRelative", label: "Use a root-relative path <strong>/css/mystyle.css</strong> for the stylesheet", pattern: "href\\s*=\\s*[\"']/css/mystyle\\.css[\"']", flags: "i", linePattern: "href\\s*=\\s*[\"']/css/mystyle\\.css", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "FIX_THIS_PATH", flags: "", msg: "Replace all <strong>FIX_THIS_PATH</strong> placeholders with the correct file paths." },
        { pattern: "src\\s*=\\s*[\"']/images/picture\\.jpg[\"'][^>]*alt\\s*=\\s*[\"']Local", flags: "i", msg: "For a file in a subfolder of the current directory, use <code class='w3-codespan'>images/picture.jpg</code> (no leading slash)." }
      ]
    }
  ]
};
