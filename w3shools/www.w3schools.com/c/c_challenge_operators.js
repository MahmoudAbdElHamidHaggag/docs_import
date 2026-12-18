window.CHALLENGE_DATA = {
challenges: [
{
id: "operators",
intro:
"Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
"<ol style='margin:8px 0 0 18px;padding:0'>" +
"<li style='margin-top:8px'>Declare two <code class='w3-codespan'>int</code> variables named <code class='w3-codespan'>itemPrice</code> and <code class='w3-codespan'>shippingCost</code>, and assign them values</li>" +
"<li style='margin-top:8px'>Create an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>sum</code></li>" +
"<li style='margin-top:8px'>Calculate the total cost by adding <code class='w3-codespan'>itemPrice</code> and <code class='w3-codespan'>shippingCost</code> (store the result in <code class='w3-codespan'>sum</code>)</li>" +
"<li style='margin-top:8px'>Print the total cost using <code class='w3-codespan'>printf</code></li>" +
"</ol>",

  starter:
    "#include <stdio.h>\n\n" +
    "int main() {\n" +
    "  // Write itemPrice here\n" +
    "  // Write shippingCost here\n\n" +
    "  // Write sum here (itemPrice + shippingCost)\n\n" +
    "  // Print sum here\n\n" +
    "  return 0;\n" +
    "}\n",

  solution:
    "#include <stdio.h>\n\n" +
    "int main() {\n" +
    "  int itemPrice = 50;\n" +
    "  int shippingCost = 15;\n\n" +
    "  int sum = itemPrice + shippingCost;\n\n" +
    "  printf(\"%d\", sum);\n\n" +
    "  return 0;\n" +
    "}\n",

  requirements: [
    {
      type: "regex",
      id: "hasInclude",
      label: "Include <code class='w3-codespan'>stdio.h</code>",
      pattern: "^\\s*#\\s*include\\s*<\\s*stdio\\.h\\s*>",
      flags: "m",
      linePattern: "^\\s*#\\s*include\\s*<\\s*stdio\\.h\\s*>\\s*(?:(//.*)?)\\s*$",
      lineFlags: "m"
    },

    {
      type: "regex",
      id: "hasMain",
      label: "Have <code class='w3-codespan'>int main()</code>",
      pattern: "\\bint\\s+main\\s*\\(\\s*(?:void\\s*)?\\)\\s*\\{",
      flags: ""
    },

    {
      type: "regex",
      id: "declItemPrice",
      label: "Declare <code class='w3-codespan'>int itemPrice</code>",
      pattern: "\\bint\\b\\s+[^;\\n]*\\bitemPrice\\b\\s*(?:=|,|;)",
      flags: ""
    },
    {
      type: "regex",
      id: "assignItemPrice",
      label: "Assign an integer value to <code class='w3-codespan'>itemPrice</code>",
      pattern:
        "(?:" +
          "\\bint\\b\\s+[^;\\n]*\\bitemPrice\\b\\s*=\\s*-?\\d+\\s*(?:,|;)" +
        "|" +
          "\\bitemPrice\\s*=\\s*-?\\d+\\s*;" +
        ")",
      flags: ""
    },

    {
      type: "regex",
      id: "declShippingCost",
      label: "Declare <code class='w3-codespan'>int shippingCost</code>",
      pattern: "\\bint\\b\\s+[^;\\n]*\\bshippingCost\\b\\s*(?:=|,|;)",
      flags: ""
    },
    {
      type: "regex",
      id: "assignShippingCost",
      label: "Assign an integer value to <code class='w3-codespan'>shippingCost</code>",
      pattern:
        "(?:" +
          "\\bint\\b\\s+[^;\\n]*\\bshippingCost\\b\\s*=\\s*-?\\d+\\s*(?:,|;)" +
        "|" +
          "\\bshippingCost\\s*=\\s*-?\\d+\\s*;" +
        ")",
      flags: ""
    },

    {
      type: "regex",
      id: "declSum",
      label: "Declare <code class='w3-codespan'>int sum</code>",
      pattern: "\\bint\\b\\s+[^;\\n]*\\bsum\\b\\s*(?:=|,|;)",
      flags: ""
    },

    {
      type: "regex",
      id: "calcSum",
      label: "Calculate <code class='w3-codespan'>sum</code> using <code class='w3-codespan'>itemPrice + shippingCost</code>",
      pattern:
        "(?:" +
          "(?:\\bint\\b\\s+sum\\s*=\\s*)?\\(?\\s*(?:itemPrice\\s*\\+\\s*shippingCost|shippingCost\\s*\\+\\s*itemPrice)\\s*\\)?\\s*;" +
        "|" +
          "\\bsum\\s*=\\s*\\(?\\s*(?:itemPrice\\s*\\+\\s*shippingCost|shippingCost\\s*\\+\\s*itemPrice)\\s*\\)?\\s*;" +
        "|" +
          "\\bsum\\s*=\\s*itemPrice\\s*;[\\s\\S]*?\\bsum\\s*=\\s*sum\\s*\\+\\s*shippingCost\\s*;" +
        "|" +
          "\\bsum\\s*=\\s*shippingCost\\s*;[\\s\\S]*?\\bsum\\s*=\\s*sum\\s*\\+\\s*itemPrice\\s*;" +
        "|" +
          "\\bsum\\s*=\\s*itemPrice\\s*;[\\s\\S]*?\\bsum\\s*\\+=\\s*shippingCost\\s*;" +
        "|" +
          "\\bsum\\s*=\\s*shippingCost\\s*;[\\s\\S]*?\\bsum\\s*\\+=\\s*itemPrice\\s*;" +
        ")",
      flags: ""
    },

    {
      type: "regex",
      id: "printSum",
      label: "Print <code class='w3-codespan'>sum</code> with <code class='w3-codespan'>%d</code> or <code class='w3-codespan'>%i</code>",
      pattern:
        "printf\\s*\\(\\s*\"[^\"]*%(?:d|i)(?=(?:\"|\\\\n|[^a-zA-Z\"]))[^\"]*\"\\s*,\\s*\\(*\\s*sum\\s*\\)*\\s*\\)\\s*;",
      flags: ""
    },

    {
      type: "regex",
      id: "return0",
      label: "End with <code class='w3-codespan'>return 0;</code>",
      pattern: "\\breturn\\s+0\\s*;",
      flags: ""
    },

    {
      type: "regex",
      id: "endsWithBrace",
      label: "End with a closing <code class='w3-codespan'>}</code>",
      pattern: "\\}\\s*$",
      flags: ""
    }
  ]
}
]
};
