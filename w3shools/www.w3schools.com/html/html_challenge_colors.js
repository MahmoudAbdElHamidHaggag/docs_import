window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "colors_apply",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the background color of the <code class='w3-codespan'>&lt;h1&gt;</code> to <strong>DodgerBlue</strong></li>" +
        "<li style='margin-top:8px'>Set the text color of the first paragraph to <strong>Tomato</strong></li>" +
        "<li style='margin-top:8px'>Set the border color of the second paragraph to <strong>MediumSeaGreen</strong> (use <code class='w3-codespan'>border:2px solid MediumSeaGreen</code>)</li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Color Names</h1>\n" +
        "\n" +
        "<p>HTML supports 140 standard color names.</p>\n" +
        "\n" +
        "<p>Colors can be applied to borders too.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1 style=\"background-color:DodgerBlue;\">Color Names</h1>\n" +
        "\n" +
        "<p style=\"color:Tomato;\">HTML supports 140 standard color names.</p>\n" +
        "\n" +
        "<p style=\"border:2px solid MediumSeaGreen;\">Colors can be applied to borders too.</p>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasBgColor", label: "Set the background color of <code class=\"w3-codespan\">&lt;h1&gt;</code> to <strong>DodgerBlue</strong>", pattern: "<h1\\s[^>]*style\\s*=\\s*[\"'][^\"']*background-color\\s*:\\s*DodgerBlue", flags: "i", linePattern: "background-color\\s*:\\s*DodgerBlue", lineFlags: "i" },
        { type: "regex", id: "hasTextColor", label: "Set the text color of the first paragraph to <strong>Tomato</strong>", pattern: "^(?:(?!<p[\\s>])[\\s\\S])*<p\\s[^>]*style\\s*=\\s*[\"'](?:[^\"']*;)?\\s*color\\s*:\\s*Tomato", flags: "i", linePattern: "(?:^|[\"';\\s])color\\s*:\\s*Tomato", lineFlags: "i" },
        { type: "regex", id: "hasBorder", label: "Set the border color of the second paragraph to <strong>MediumSeaGreen</strong>", pattern: "^(?:(?!<p[\\s>])[\\s\\S])*<p[\\s>](?:(?!<p[\\s>])[\\s\\S])*<p\\s[^>]*style\\s*=\\s*[\"'][^\"']*border\\s*:[^\"']*MediumSeaGreen", flags: "i", linePattern: "border\\s*:[^;]*MediumSeaGreen", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "background-color\\s*:\\s*Dodger\\s+Blue", flags: "i", msg: "The color name is one word: <code class='w3-codespan'>DodgerBlue</code>, not <code class='w3-codespan'>Dodger Blue</code>." },
        { pattern: "^(?:(?!<p[\\s>])[\\s\\S])*<p\\s[^>]*style\\s*=\\s*[\"'][^\"']*border\\s*:[^\"']*MediumSeaGreen", flags: "i", msg: "The border goes on the <strong>second</strong> paragraph, not the first." },
        { pattern: "^(?:(?!<p[\\s>])[\\s\\S])*<p[\\s>](?:(?!<p[\\s>])[\\s\\S])*<p\\s[^>]*style\\s*=\\s*[\"'](?:[^\"']*;)?\\s*color\\s*:\\s*Tomato", flags: "i", msg: "The text color goes on the <strong>first</strong> paragraph, not the second." }
      ]
    }
  ]
};
