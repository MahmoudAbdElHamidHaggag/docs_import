window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "input_types_mix",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Set the email input type to <code class='w3-codespan'>email</code></li>" +
        "<li style='margin-top:8px'>Set the password input type to <code class='w3-codespan'>password</code></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>checkbox</code> input with <code class='w3-codespan'>name=\"remember\"</code></li>" +
        "<li style='margin-top:8px'>Add a <code class='w3-codespan'>submit</code> input with <code class='w3-codespan'>value=\"Log In\"</code></li>" +
        "</ol>",
      starter:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Login</h1>\n" +
        "\n" +
        "<form>\n" +
        "  <label for=\"email\">Email:</label><br>\n" +
        "  <input type=\"FIX\" id=\"email\" name=\"email\"><br><br>\n" +
        "\n" +
        "  <label for=\"pwd\">Password:</label><br>\n" +
        "  <input type=\"FIX\" id=\"pwd\" name=\"pwd\"><br><br>\n" +
        "\n" +
        "  <!-- Add checkbox and submit here -->\n" +
        "</form>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      solution:
        "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<body>\n" +
        "\n" +
        "<h1>Login</h1>\n" +
        "\n" +
        "<form>\n" +
        "  <label for=\"email\">Email:</label><br>\n" +
        "  <input type=\"email\" id=\"email\" name=\"email\"><br><br>\n" +
        "\n" +
        "  <label for=\"pwd\">Password:</label><br>\n" +
        "  <input type=\"password\" id=\"pwd\" name=\"pwd\"><br><br>\n" +
        "\n" +
        "  <input type=\"checkbox\" name=\"remember\"> Remember me<br><br>\n" +
        "  <input type=\"submit\" value=\"Log In\">\n" +
        "</form>\n" +
        "\n" +
        "</body>\n" +
        "</html>\n",
      requirements: [
        { type: "regex", id: "hasEmail", label: "Set the email input type to <code class=\"w3-codespan\">email</code>", pattern: "<input[^>]*type\\s*=\\s*[\"']email[\"'][^>]*name\\s*=\\s*[\"']email[\"']", flags: "i", linePattern: "type\\s*=\\s*[\"']email[\"']", lineFlags: "i" },
        { type: "regex", id: "hasPassword", label: "Set the password input type to <code class=\"w3-codespan\">password</code>", pattern: "<input[^>]*type\\s*=\\s*[\"']password[\"']", flags: "i", linePattern: "type\\s*=\\s*[\"']password[\"']", lineFlags: "i" },
        { type: "regex", id: "hasCheckbox", label: "Add a <code class=\"w3-codespan\">checkbox</code> input with <code class=\"w3-codespan\">name=\"remember\"</code>", pattern: "<input[^>]*type\\s*=\\s*[\"']checkbox[\"'][^>]*name\\s*=\\s*[\"']remember[\"']", flags: "i", linePattern: "type\\s*=\\s*[\"']checkbox[\"']", lineFlags: "i" },
        { type: "regex", id: "hasSubmit", label: "Add a <code class=\"w3-codespan\">submit</code> input with <code class=\"w3-codespan\">value=\"Log In\"</code>", pattern: "<input[^>]*type\\s*=\\s*[\"']submit[\"'][^>]*value\\s*=\\s*[\"']Log In[\"']", flags: "i", linePattern: "type\\s*=\\s*[\"']submit[\"']", lineFlags: "i" }
      ],
      commonMistakes: [
        { pattern: "type\\s*=\\s*[\"']FIX[\"']", flags: "", msg: "Replace <strong>FIX</strong> with the correct input type." },
        { pattern: "type\\s*=\\s*[\"']text[\"'][^>]*name\\s*=\\s*[\"']pwd", flags: "i", msg: "Use <code class='w3-codespan'>type=\"password\"</code> for the password field so characters are hidden." }
      ]
    }
  ]
};
