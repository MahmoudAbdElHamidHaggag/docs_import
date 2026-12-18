window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "string_formatting",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>price</code> with the value <strong>49</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>txt</code> using an f-string with <code class='w3-codespan'>price</code> as a placeholder</li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>txt</code></li>" +
        "</ol>",
      starter:
        "# Create a variable\n\n" +
        "# Create an f-string\n\n" +
        "# Print the result\n\n",
      solution:
        "# Create a variable\n" +
        "price = 49\n\n" +
        "# Create an f-string\n" +
        "txt = f\"The price is {price} dollars\"\n\n" +
        "# Print the result\n" +
        "print(txt)\n",
      requirements: [
        { type: "regex", id: "hasPrice", label: "Create <code class=\"w3-codespan\">price</code> with value <strong>49</strong>", pattern: "^[^#\\n]*price\\s*=\\s*49\\b", flags: "m", linePattern: "price\\s*=\\s*49", lineFlags: "" },
        { type: "regex", id: "hasFString", label: "Create an f-string with <code class=\"w3-codespan\">{price}</code>", pattern: "^[^#\\n]*price\\s*=\\s*49[\\s\\S]*^[^#\\n]*txt\\s*=\\s*f[\"'].*\\{price\\}.*[\"']", flags: "m", linePattern: "f[\"'].*\\{price\\}", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print <code class=\"w3-codespan\">txt</code>", pattern: "^[^#\\n]*txt\\s*=\\s*f[\"'][\\s\\S]*^[^#\\n]*print\\s*\\(\\s*txt\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*txt\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*txt\\s*=\\s*[\"'][^f]", flags: "m", msg: "Use an f-string: <code class='w3-codespan'>f\"The price is {price} dollars\"</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
