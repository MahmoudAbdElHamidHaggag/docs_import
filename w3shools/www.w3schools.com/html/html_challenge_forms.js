window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "forms_basic",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;form&gt;</code> element</li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;label&gt;</code> with the text <strong>First name:</strong> and <code class='w3-codespan'>for=\"fname\"</code></li>" +
        "<li style='margin-top:8px'>Add a text <code class='w3-codespan'>&lt;input&gt;</code> with <code class='w3-codespan'>id=\"fname\"</code> and <code class='w3-codespan'>name=\"fname\"</code></li>" +
        "<li style='margin-top:8px'>Add a submit button using <code class='w3-codespan'>&lt;input type=\"submit\" value=\"Submit\"&gt;</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Registration</h1>\n" +
        "\n" +
        "<!-- Add a form here -->\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Registration</h1>\n" +
        "\n" +
        "<form>\n" +
        "  <label for=\"fname\">First name:</label><br>\n" +
        "  <input type=\"text\" id=\"fname\" name=\"fname\"><br><br>\n" +
        "  <input type=\"submit\" value=\"Submit\">\n" +
        "</form>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasForm", label: "Add a <code class=\"w3-codespan\">&lt;form&gt;</code> element", pattern: "<form[^>]*>[\\s\\S]*</form>", flags: "i", linePattern: "</?form>", lineFlags: "i" },
        { type: "regex", id: "hasLabel", label: "Add a <code class=\"w3-codespan\">&lt;label&gt;</code> with <code class=\"w3-codespan\">for=\"fname\"</code>", pattern: "<label\\s[^>]*for\\s*=\\s*[\"']fname[\"'][^>]*>\\s*First name:\\s*</label>", flags: "i", linePattern: "<label\\s[^>]*for\\s*=\\s*[\"']fname", lineFlags: "i" },
        { type: "regex", id: "hasInput", label: "Add a text <code class=\"w3-codespan\">&lt;input&gt;</code> with <code class=\"w3-codespan\">id=\"fname\"</code> and <code class=\"w3-codespan\">name=\"fname\"</code>", pattern: "<input\\s[^>]*type\\s*=\\s*[\"']text[\"'][^>]*id\\s*=\\s*[\"']fname[\"']", flags: "i", linePattern: "type\\s*=\\s*[\"']text[\"'][^>]*id\\s*=\\s*[\"']fname", lineFlags: "i" },
        { type: "regex", id: "hasSubmit", label: "Add a submit button", pattern: "<input\\s[^>]*type\\s*=\\s*[\"']submit[\"']", flags: "i", linePattern: "type\\s*=\\s*[\"']submit", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<input[^>]*type\\s*=\\s*[\"']text[\"'](?![^>]*name\\s*=)", flags: "i", msg: "Add a <code class='w3-codespan'>name</code> attribute to the input - without it, the form data won't be submitted." },
        { pattern: "<label>\\s*First name", flags: "i", msg: "Add a <code class='w3-codespan'>for</code> attribute to the label to link it to the input field." }
      ]
    }
  ]
};
