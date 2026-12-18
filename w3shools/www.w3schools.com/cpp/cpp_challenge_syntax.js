// cpp_syntax_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "syntax",
      intro:
        "Use the editor to complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>main()</code> function</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>cout</code> to print <strong>Hello, C++!</strong></li>" +
        "<li style='margin-top:8px'>End the program with <code class='w3-codespan'>return 0;</code></li>" +
        "</ol>" +
        "<p><b>Note:</b> Remember curly braces and semicolons.</p>",

      starter:
        "#include <iostream>\n" +
        "using namespace std;\n\n" +
        "// 1) Write the main() function here\n" +
        "// 2) Use cout to print \"Hello, C++!\"\n" +
        "// 3) End the program with return 0;\n",

      solution:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  cout << \"Hello, C++!\";\n" +
        "  return 0;\n" +
        "}\n",

      requirements: [
        {
          type: "regex",
          id: "hasInclude",
          label: "Include iostream",
          pattern: "^\\s*#\\s*include\\s*<\\s*iostream\\s*>\\s*$",
          flags: "m"
        },

{
  type: "regex",
  id: "hasStdAccess",
  label: "Use namespace std or use std::cout",
  pattern:
    "(?:" +
      "\\busing\\s+namespace\\s+std\\s*;" +
    "|" +
      "\\bstd\\s*::\\s*cout\\b" +
    ")",
  flags: ""
},

        {
          type: "regex",
          id: "hasMain",
          label: "Have int main()",
          pattern: "\\bint\\s+main\\s*\\(\\s*(?:void\\s*)?\\)\\s*\\{",
          flags: ""
        },

        // cout (newline optional, std::cout allowed)
        {
          type: "regex",
          id: "hasCout",
          label: "Print \"Hello, C++!\" using cout",
          pattern:
            "\\b(?:std\\s*::\\s*)?cout\\s*<<[\\s\\S]*?\"\\s*Hello,\\s*C\\+\\+!?\\s*\"[\\s\\S]*?;",
          flags: ""
        },

        {
          type: "regex",
          id: "hasReturn0",
          label: "End with return 0;",
          pattern: "^(?:(?!\\/\\/)[^\\n])*\\breturn\\s+0\\s*;",
          flags: "m"
        },

        {
          type: "regex",
          id: "endsWithBrace",
          label: "End with a closing }",
          pattern: "\\}\\s*(?:\\/\\/[^\\n]*\\s*|\\/\\*[\\s\\S]*?\\*\\/\\s*)*$",
          flags: ""
        },
      ]
    }
  ]
};
