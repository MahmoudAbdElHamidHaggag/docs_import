// cpp_output_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "output",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>cout</code> to print your <strong>name</strong> followed by a new line</li>" +
        "<li style='margin-top:8px'>Use another <code class='w3-codespan'>cout</code> to print your <strong>age</strong></li>" +
        "</ol>" +
        "<p><b>Note:</b> Remember to end each statement with a semicolon.</p>",

      starter:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  // 1) Print your name with a new line\n" +
        "  // 2) Print your age\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\nusing namespace std;\n\nint main() {\n" +
        "  cout << \"John\" << \"\\n\";\n" +
        "  cout << 25;\n\n" +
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
    pattern: "\\bint\\s+main\\s*\\(\\s*(?:void\\s*)?\\)\\s*\\{",
    flags: ""
  },

  // Encourage "two cout statements"
  {
    type: "regex",
    id: "twoCouts",
    label: "Use two cout statements",
    pattern: "\\b(?:std\\s*::\\s*)?cout\\s*<<[\\s\\S]*?\\b(?:std\\s*::\\s*)?cout\\s*<<",
    flags: ""
  },

{
  type: "regex",
  id: "printNameWithNewline",
  label: "Print a name with a new line",
  pattern:
    "(?:" +
      // one statement: cout << (\"Name\\n\");
      "(?:std\\s*::\\s*)?cout\\s*<<\\s*\\(?\\s*\"(?:[^\"\\\\]|\\\\.)*\\\\n\"\\s*\\)?\\s*;" +
    "|" +
      // one statement: cout << (\"Name\") << (\"\\n\"|'\\n'|endl);
      "(?:std\\s*::\\s*)?cout\\s*<<\\s*\\(?\\s*\"(?:[^\"\\\\]|\\\\.)+\"\\s*\\)?\\s*<<\\s*\\(?\\s*(?:(?:std\\s*::\\s*)?endl|\"\\\\n\"|'\\\\n')\\s*\\)?\\s*;" +
    "|" +
      // two statements: cout << (\"Name\"); ... cout << (\"\\n\"|'\\n'|endl);
      "(?:std\\s*::\\s*)?cout\\s*<<\\s*\\(?\\s*\"(?:[^\"\\\\]|\\\\.)+\"\\s*\\)?\\s*;[\\s\\S]*?" +
      "(?:std\\s*::\\s*)?cout\\s*<<\\s*\\(?\\s*(?:(?:std\\s*::\\s*)?endl|\"\\\\n\"|'\\\\n')\\s*\\)?\\s*;" +
    ")",
  flags: ""
},

{
  type: "regex",
  id: "printAge",
  label: "Print a valid age",
  pattern:
    "(?:std\\s*::\\s*)?cout\\s*<<\\s*\\(?\\s*(?:\\d|[1-9]\\d|1[01]\\d|12[0-5])\\s*\\)?\\s*;",
  flags: ""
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
    id: "endsWithBrace",
    label: "End with a closing }",
    pattern: "\\}\\s*$",
    flags: ""
  }
]
    }
  ]
};
