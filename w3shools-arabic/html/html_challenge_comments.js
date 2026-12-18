window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "comments_usage",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add an HTML comment with the text <strong>This is the navigation</strong> above the first paragraph</li>" +
        "<li style='margin-top:8px'>Comment out the second paragraph so it is hidden from the browser</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Website</h1>\n" +
        "\n" +
        "<p>Home | About | Contact</p>\n" +
        "\n" +
        "<p>This paragraph should be hidden.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Website</h1>\n" +
        "\n" +
        "<!-- This is the navigation -->\n" +
        "<p>Home | About | Contact</p>\n" +
        "\n" +
        "<!-- <p>This paragraph should be hidden.</p> -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasComment", label: "Add a comment with the text <strong>This is the navigation</strong> above the first paragraph", pattern: "^(?:(?!<p[\\s>])[\\s\\S])*<!--\\s*This is the navigation\\s*-->", flags: "i", linePattern: "<!--\\s*This is the navigation", lineFlags: "i" },
        { type: "regex", id: "hasHidden", label: "Comment out the second paragraph to hide it", pattern: "<!--(?:(?!-->)[\\s\\S])*<p>\\s*This paragraph should be hidden\\.\\s*</p>(?:(?!<!--)[\\s\\S])*?-->", flags: "i", linePattern: "<!--.*This paragraph should be hidden", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<!-\\s*This is the navigation", flags: "i", msg: "HTML comments start with <code class='w3-codespan'>&lt;!--</code> (two dashes), not one." },
        { pattern: "<p>\\s*This paragraph should be hidden\\.\\s*</p>\\s*(?!\\s*-->)", flags: "i", msg: "Wrap the paragraph in <code class='w3-codespan'>&lt;!-- ... --&gt;</code> to hide it from the browser." }
      ]
    }
  ]
};
