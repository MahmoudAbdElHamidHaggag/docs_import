window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "audio_embed",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add an <code class='w3-codespan'>&lt;audio&gt;</code> element with the <code class='w3-codespan'>controls</code> attribute</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;source&gt;</code> with <code class='w3-codespan'>src=\"horse.mp3\"</code> and <code class='w3-codespan'>type=\"audio/mpeg\"</code></li>" +
        "<li style='margin-top:8px'>Add a second <code class='w3-codespan'>&lt;source&gt;</code> with <code class='w3-codespan'>src=\"horse.ogg\"</code> and <code class='w3-codespan'>type=\"audio/ogg\"</code></li>" +
        "<li style='margin-top:8px'>Add fallback text: <strong>Your browser does not support the audio element.</strong></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Audio</h1>\n" +
        "\n" +
        "<!-- Add audio here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>My Audio</h1>\n" +
        "\n" +
        "<audio controls>\n" +
        "  <source src=\"horse.mp3\" type=\"audio/mpeg\">\n" +
        "  <source src=\"horse.ogg\" type=\"audio/ogg\">\n" +
        "  Your browser does not support the audio element.\n" +
        "</audio>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasAudio", label: "Add an <code class=\"w3-codespan\">&lt;audio&gt;</code> element with <code class=\"w3-codespan\">controls</code>", pattern: "<audio[^>]*\\scontrols[\\s>]", flags: "i", linePattern: "</?audio", lineFlags: "i" },
        { type: "regex", id: "hasMp3", label: "Add a source for <strong>horse.mp3</strong>", pattern: "<audio[\\s\\S]*<source[^>]*src\\s*=\\s*[\"']horse\\.mp3[\"'][^>]*type\\s*=\\s*[\"']audio/mpeg[\"'][\\s\\S]*</audio>", flags: "i", linePattern: "horse\\.mp3", lineFlags: "i" },
        { type: "regex", id: "hasOgg", label: "Add a source for <strong>horse.ogg</strong>", pattern: "<audio[\\s\\S]*<source[^>]*src\\s*=\\s*[\"']horse\\.ogg[\"'][^>]*type\\s*=\\s*[\"']audio/ogg[\"'][\\s\\S]*</audio>", flags: "i", linePattern: "horse\\.ogg", lineFlags: "i" },
        { type: "regex", id: "hasFallback", label: "Add fallback text for unsupported browsers", pattern: "<audio[\\s\\S]*Your browser does not support the audio element\\.[\\s\\S]*</audio>", flags: "i", linePattern: "Your browser does not support", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<video[^>]*horse", flags: "i", msg: "Use the <code class='w3-codespan'>&lt;audio&gt;</code> element for audio files, not <code class='w3-codespan'>&lt;video&gt;</code>." },
        { pattern: "<audio[^>]*src\\s*=", flags: "i", msg: "Use <code class='w3-codespan'>&lt;source&gt;</code> child elements to specify audio files, so you can provide multiple formats." }
      ]
    }
  ]
};
