// cpp_booleans_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "boolean",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare two <code class='w3-codespan'>int</code> variables named <code class='w3-codespan'>age</code> and <code class='w3-codespan'>minAge</code></li>" +
        "<li style='margin-top:8px'>Assign them values</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>cout</code> to print the result of <code class='w3-codespan'>age &gt;= minAge</code></li>" +
        "</ol>",

      starter:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  // Declare and assign age\n" +
        "  // Declare and assign minAge\n\n" +
        "  // Print age >= minAge\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  int age = 20;\n" +
        "  int minAge = 18;\n\n" +
        "  cout << (age >= minAge);\n\n" +
        "  return 0;\n" +
        "}\n",

requirements: [
  {
    type: "regex",
    id: "hasInclude",
    label: "Include iostream",
    pattern: "^\\s*#\\s*include\\s*<\\s*iostream\\s*>",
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
    pattern: "\\bint\\s+main\\s*\\(\\s*\\)\\s*\\{",
    flags: ""
  },

  // --------------------
  // age (declare + assign)
  // --------------------
  {
    type: "regex",
    id: "declAge",
    label: "Declare int age",
    // allow: int age; | int age = 20; | int age, minAge;
    pattern: "\\bint\\s+[^;\\n]*\\bage\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignAge",
    label: "Assign a value to age",
    pattern:
      "(?:" +
        // initialization in declaration (also works in comma decls)
        "\\bint\\s+[^;\\n]*\\bage\\b\\s*=\\s*[-]?\\d+[^;\\n]*;" +
      "|" +
        // later assignment
        "\\bage\\s*=\\s*[-]?\\d+\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // minAge (declare + assign)
  // --------------------
  {
    type: "regex",
    id: "declMinAge",
    label: "Declare int minAge",
    pattern: "\\bint\\s+[^;\\n]*\\bminAge\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignMinAge",
    label: "Assign a value to minAge",
    pattern:
      "(?:" +
        "\\bint\\s+[^;\\n]*\\bminAge\\b\\s*=\\s*[-]?\\d+[^;\\n]*;" +
      "|" +
        "\\bminAge\\s*=\\s*[-]?\\d+\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // print comparison
  // --------------------
{
  type: "regex",
  id: "printComparison",
  label: "Print age >= minAge with cout",
  pattern:
    "(?:^|[;\\n\\r])\\s*" +                    // start of statement-ish
    "(?:std\\s*::\\s*)?cout\\s*" +
    "(?:<<\\s*[^;]*?)*?" +                     // allow prior streamed stuff (text, boolalpha, etc.)
"<<\\s*\\(+\\s*age\\s*>=\\s*minAge\\s*\\)+\\s*" +
    "(?:<<\\s*[^;]*?)*?" +                     // allow more streaming after
    "\\s*;",
  flags: "m"
},

  {
    type: "regex",
    id: "return0",
    label: "End with return 0;",
    pattern: "\\breturn\\s+0\\s*;",
    flags: ""
  },
  {
    type: "regex",
    id: "endsWithBraceRegex",
    label: "End with a closing }",
    pattern: "\\}\\s*$",
    flags: ""
  }
]
    }
  ]
};
