// cpp_strings_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "strings",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare a <code class='w3-codespan'>string</code> variable named <code class='w3-codespan'>message</code></li>" +
        "<li style='margin-top:8px'>Store the text <code class='w3-codespan'>Hello</code> in the string</li>" +
        "<li style='margin-top:8px'>Print the string using <code class='w3-codespan'>cout</code></li>" +
        "</ol>",

      starter:
        "#include <iostream>\n#include <string>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  // Write your code here\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\n#include <string>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  string message = \"Hello\";\n" +
        "  cout << message;\n\n" +
        "  return 0;\n" +
        "}\n",

requirements: [
  {
    type: "regex",
    id: "hasIncludeIostream",
    label: "Include iostream",
    pattern: "^\\s*#\\s*include\\s*<\\s*iostream\\s*>",
    flags: "m"
  },
  {
    type: "regex",
    id: "hasIncludeString",
    label: "Include string",
    pattern: "^\\s*#\\s*include\\s*<\\s*string\\s*>",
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
        "\\bstd\\s*::\\s*string\\b" +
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
  // message declared
  // --------------------
  {
    type: "regex",
    id: "declMessage",
    label: "Declare string message",
    // allow: string message; | std::string message; | string message = ...; | string message{...}; | string message(...);
    // also allow comma lists: string message, other;
    pattern:
      "\\b(?:std\\s*::\\s*)?string\\s+[^;\\n]*\\bmessage\\b[^;\\n]*(?:[;=,{(])",
    flags: ""
  },

  // --------------------
  // message set to "Hello"
  // --------------------
  {
    type: "regex",
    id: "assignMessage",
    label: "Store \"Hello\" in message",
    pattern:
      "(?:" +
        // initialization with =
        "\\b(?:std\\s*::\\s*)?string\\s+[^;\\n]*\\bmessage\\b\\s*=\\s*(?:(?:std\\s*::\\s*)?string\\s*\\(\\s*)?\"Hello\"\\s*\\)?\\s*;" +
      "|" +
        // initialization with braces: string message{\"Hello\"};
        "\\b(?:std\\s*::\\s*)?string\\s+[^;\\n]*\\bmessage\\b\\s*\\{\\s*\"Hello\"\\s*\\}\\s*;" +
      "|" +
        // initialization with parens: string message(\"Hello\");
        "\\b(?:std\\s*::\\s*)?string\\s+[^;\\n]*\\bmessage\\b\\s*\\(\\s*\"Hello\"\\s*\\)\\s*;" +
      "|" +
        // later assignment: message = "Hello";
        "\\bmessage\\s*=\\s*(?:(?:std\\s*::\\s*)?string\\s*\\(\\s*)?\"Hello\"\\s*\\)?\\s*;" +
      "|" +
        // assign method: message.assign("Hello");
        "\\bmessage\\s*\\.\\s*assign\\s*\\(\\s*\"Hello\"\\s*\\)\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // print message with cout (same statement)
  // --------------------
  {
    type: "regex",
    id: "printString",
    label: "Print message using cout",
    pattern:
      "(?:^|[;\\n\\r])\\s*(?:std\\s*::\\s*)?cout\\s*<<[^;]*\\bmessage\\b[^;]*;",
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
    id: "endsWithBrace",
    label: "End with a closing }",
    pattern: "\\}\\s*$",
    flags: ""
  }
]
    }
  ]
};
