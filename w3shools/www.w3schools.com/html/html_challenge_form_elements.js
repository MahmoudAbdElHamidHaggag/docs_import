window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "form_elements_select",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;select&gt;</code> element with <code class='w3-codespan'>name=\"car\"</code></li>" +
        "<li style='margin-top:8px'>Add three <code class='w3-codespan'>&lt;option&gt;</code> elements: <strong>Volvo</strong>, <strong>Saab</strong>, <strong>Fiat</strong></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>&lt;textarea&gt;</code> element with <code class='w3-codespan'>name=\"message\"</code> and <code class='w3-codespan'>rows=\"4\"</code> and <code class='w3-codespan'>cols=\"30\"</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Reservation</h1>\n" +
        "\n" +
        "<form>\n" +
        "  <label>Choose a car:</label><br>\n" +
        "  <!-- Add select here -->\n" +
        "\n" +
        "  <br><br>\n" +
        "  <label>Your message:</label><br>\n" +
        "  <!-- Add textarea here -->\n" +
        "</form>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Reservation</h1>\n" +
        "\n" +
        "<form>\n" +
        "  <label>Choose a car:</label><br>\n" +
        "  <select name=\"car\">\n" +
        "    <option>Volvo</option>\n" +
        "    <option>Saab</option>\n" +
        "    <option>Fiat</option>\n" +
        "  </select>\n" +
        "\n" +
        "  <br><br>\n" +
        "  <label>Your message:</label><br>\n" +
        "  <textarea name=\"message\" rows=\"4\" cols=\"30\"></textarea>\n" +
        "</form>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasSelect", label: "Add a <code class=\"w3-codespan\">&lt;select&gt;</code> with <code class=\"w3-codespan\">name=\"car\"</code>", pattern: "<select[^>]*name\\s*=\\s*[\"']car[\"']", flags: "i", linePattern: "</?select|<option", lineFlags: "i" },
        { type: "regex", id: "hasOptions", label: "Add options for <strong>Volvo</strong>, <strong>Saab</strong>, and <strong>Fiat</strong>", pattern: "<option[^>]*>\\s*Volvo\\s*</option>[\\s\\S]*<option[^>]*>\\s*Saab\\s*</option>[\\s\\S]*<option[^>]*>\\s*Fiat\\s*</option>", flags: "i", linePattern: "<option", lineFlags: "i" },
        { type: "regex", id: "hasTextarea", label: "Add a <code class=\"w3-codespan\">&lt;textarea&gt;</code> with <strong>rows=\"4\"</strong> and <strong>cols=\"30\"</strong>", pattern: "<textarea[^>]*name\\s*=\\s*[\"']message[\"'][^>]*rows\\s*=\\s*[\"']4[\"'][^>]*cols\\s*=\\s*[\"']30[\"']", flags: "i", linePattern: "<textarea", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "<input[^>]*type\\s*=\\s*[\"']select", flags: "i", msg: "A dropdown uses the <code class='w3-codespan'>&lt;select&gt;</code> element, not <code class='w3-codespan'>&lt;input type=\"select\"&gt;</code>." },
        { pattern: "<input[^>]*type\\s*=\\s*[\"']textarea", flags: "i", msg: "Use the <code class='w3-codespan'>&lt;textarea&gt;</code> element, not <code class='w3-codespan'>&lt;input type=\"textarea\"&gt;</code>." }
      ]
    }
  ]
};
