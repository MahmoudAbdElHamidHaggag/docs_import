window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "rwd_videos_responsive",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Make the video responsive: set <code class='w3-codespan'>video</code> max-width to <strong>100%</strong> and height to <strong>auto</strong></li>" +
        "</ol>" +
        "<p>Using <code class='w3-codespan'>max-width</code> instead of <code class='w3-codespan'>width</code> ensures the video scales down on small screens but never scales up larger than its original size.</p>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "video {\n" +
        "  /* max-width and height */\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Responsive Video</h2>\n" +
        "<video controls>\n" +
        "  <source src=\"https://www.w3schools.com/html/movie.mp4\" type=\"video/mp4\">\n" +
        "  <source src=\"https://www.w3schools.com/html/movie.ogg\" type=\"video/ogg\">\n" +
        "</video>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        "<style>\n" +
        "video {\n" +
        "  max-width: 100%;\n" +
        "  height: auto;\n" +
        "}\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "\n" +
        "<h2>Responsive Video</h2>\n" +
        "<video controls>\n" +
        "  <source src=\"https://www.w3schools.com/html/movie.mp4\" type=\"video/mp4\">\n" +
        "  <source src=\"https://www.w3schools.com/html/movie.ogg\" type=\"video/ogg\">\n" +
        "</video>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasStyleTag", label: "Write CSS inside the <code class=\"w3-codespan\">&lt;style&gt;</code> tag", pattern: "<style>[\\s\\S]*?\\{[\\s\\S]*?</style>", flags: "i", linePattern: "</?style>", lineFlags: "i" },
        { type: "regex", id: "hasMaxWidth", label: "Set <code class=\"w3-codespan\">video</code> max-width to <strong>100%</strong>", pattern: "video\\s*\\{[^}]*max-width\\s*:\\s*100%", flags: "i", linePattern: "max-width\\s*:\\s*100%", lineFlags: "i" },
        { type: "regex", id: "hasHeight", label: "Set <code class=\"w3-codespan\">video</code> height to <strong>auto</strong>", pattern: "video\\s*\\{[^}]*height\\s*:\\s*auto", flags: "i", linePattern: "height\\s*:\\s*auto", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "video\\s*\\{[^}]*(?:^|[^-])width\\s*:\\s*100%", flags: "im", msg: "Use <code class='w3-codespan'>max-width: 100%</code> instead of <code class='w3-codespan'>width: 100%</code>. With <code class='w3-codespan'>max-width</code>, the video will scale down but never stretch larger than its original size." }
      ]
    }
  ]
};
