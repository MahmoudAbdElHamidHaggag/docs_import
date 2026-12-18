// cpp_conditions_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "conditions",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>age</code> and assign it a value</li>" +
        "<li style='margin-top:8px'>Use an <code class='w3-codespan'>if</code> statement with the <code class='w3-codespan'>>=</code> operator to check if <code class='w3-codespan'>age</code> is 18 or older</li>" +
        "<li style='margin-top:8px'>If the condition is true, print <code class='w3-codespan'>Allowed</code></li>" +
        "<li style='margin-top:8px'>Otherwise, print <code class='w3-codespan'>Not allowed</code></li>" +
        "</ol>",

      starter:
        "#include <iostream>\n" +
        "using namespace std;\n\n" +
        "int main() {\n" +
        "  // Write age here\n\n" +
        "  // Write an if statement that checks if age >= 18\n" +
        "  // If true, print \"Allowed\" inside the if block\n" +
        "  // Write an else statement\n" +
        "  // Inside the else block, print \"Not allowed\"\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\n" +
        "using namespace std;\n\n" +
        "int main() {\n" +
        "  int age = 20;\n\n" +
        "  if (age >= 18) {\n" +
        "    cout << \"Allowed\";\n" +
        "  } else {\n" +
        "    cout << \"Not allowed\";\n" +
        "  }\n\n" +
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
    id: "declaresAge",
    label: "Declare int age",
    pattern: "\\bint\\s+[^;\\n]*\\bage\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignsAge",
    label: "Assign a value to age",
    pattern:
      "(?:" +
        "\\bint\\s+[^;\\n]*\\bage\\b\\s*=\\s*[-]?\\d+[^;\\n]*;" +
      "|" +
        "\\bage\\s*=\\s*[-]?\\d+\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // if condition: age >= 18 (allow extra parentheses)
  // --------------------
  {
    type: "regex",
    id: "hasIfCondition",
    label: "Use if with age >= 18",
    pattern:
      "\\bif\\s*\\(\\s*\\(*\\s*age\\s*\\)*\\s*>=\\s*\\(*\\s*18\\s*\\)*\\s*\\)",
    flags: ""
  },

  // --------------------
  // Full if/else structure with correct prints INSIDE branches
  // Accept braced or unbraced branches.
  // --------------------
  {
    type: "regex",
    id: "validIfElseStructure",
    label: "Write a valid if/else statement",
    pattern:
      "(?:" +
        // BRACED:
        "\\bif\\s*\\(\\s*\\(*\\s*age\\s*\\)*\\s*>=\\s*\\(*\\s*18\\s*\\)*\\s*\\)\\s*" +
        "\\{[\\s\\S]*?" +
          "(?:std\\s*::\\s*)?cout\\s*<<\\s*\"Allowed\"\\s*(?:<<\\s*(?:(?:std\\s*::\\s*)?endl|\"\\\\n\"|'\\\\n'))?\\s*;[\\s\\S]*?" +
        "\\}\\s*else\\s*" +
        "\\{[\\s\\S]*?" +
          "(?:std\\s*::\\s*)?cout\\s*<<\\s*\"Not allowed\"\\s*(?:<<\\s*(?:(?:std\\s*::\\s*)?endl|\"\\\\n\"|'\\\\n'))?\\s*;[\\s\\S]*?" +
        "\\}" +
      "|" +
        // UNBRACED (single-statement branches):
        "\\bif\\s*\\(\\s*\\(*\\s*age\\s*\\)*\\s*>=\\s*\\(*\\s*18\\s*\\)*\\s*\\)\\s*" +
          "(?:std\\s*::\\s*)?cout\\s*<<\\s*\"Allowed\"\\s*(?:<<\\s*(?:(?:std\\s*::\\s*)?endl|\"\\\\n\"|'\\\\n'))?\\s*;\\s*" +
        "else\\s*" +
          "(?:std\\s*::\\s*)?cout\\s*<<\\s*\"Not allowed\"\\s*(?:<<\\s*(?:(?:std\\s*::\\s*)?endl|\"\\\\n\"|'\\\\n'))?\\s*;" +
      ")",
    flags: ""
  },

  // optional “green checks” if you still want separate borders (these are now strict exact text)
  {
    type: "regex",
    id: "printsAllowed",
    label: "Print \"Allowed\"",
    pattern: "(?:std\\s*::\\s*)?cout\\s*<<\\s*\"Allowed\"",
    flags: ""
  },
  {
    type: "regex",
    id: "printsNotAllowed",
    label: "Print \"Not allowed\"",
    pattern: "(?:std\\s*::\\s*)?cout\\s*<<\\s*\"Not allowed\"",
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
