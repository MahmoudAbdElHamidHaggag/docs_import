// cpp_while_loop_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "while_loop",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>i</code> and set it to <code class='w3-codespan'>1</code></li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>while</code> loop to run as long as <code class='w3-codespan'>i</code> is less than or equal to <code class='w3-codespan'>5</code></li>" +
        "<li style='margin-top:8px'>Inside the loop, print the value of <code class='w3-codespan'>i</code></li>" +
        "<li style='margin-top:8px'>Increase <code class='w3-codespan'>i</code> by <code class='w3-codespan'>1</code> in each loop</li>" +
        "</ol>",

      starter:
        "#include <iostream>\n" +
        "using namespace std;\n\n" +
        "int main() {\n" +
        "  // 1) Write int i \n\n" +
        "  // 2) Write while here\n" +
        "  // 3) Print i inside the loop\n" +
        "  // 4) Increase i\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\n" +
        "using namespace std;\n\n" +
        "int main() {\n" +
        "  int i = 1;\n\n" +
        "  while (i <= 5) {\n" +
        "    cout << i << \"\\n\";\n" +
        "    i++;\n" +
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

  // accept using namespace std OR std::cout usage
  {
    type: "regex",
    id: "hasStdAccess",
    label: "Access std (using namespace std or std::cout)",
    pattern:
      "(?:" +
        "\\busing\\s+namespace\\s+std\\s*;" +
      "|" +
        "\\bstd\\s*::\\s*cout\\b" +
      "|" +
        "\\bcout\\b" +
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

  // --- i (declare + set to 1) ---
  {
    type: "regex",
    id: "declI",
    label: "Declare int i",
    // allow: int i; | int i = 1; | int i, x;
    pattern: "\\bint\\s+[^;\\n]*\\bi\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignI",
    label: "Set i to 1",
    pattern:
      "(?:" +
        // init in declaration (also works in comma decls)
        "\\bint\\s+[^;\\n]*\\bi\\b\\s*=\\s*1[^;\\n]*;" +
      "|" +
        // later assignment
        "\\bi\\s*=\\s*1\\s*;" +
      ")",
    flags: ""
  },

  // while condition (allow extra parentheses; allow i<=5 or 5>=i)
  {
    type: "regex",
    id: "whileCondition",
    label: "Use while (i <= 5)",
    pattern:
      "\\bwhile\\s*\\(\\s*" +
      "(?:" +
        "\\(*\\s*i\\s*\\)*\\s*<=\\s*\\(*\\s*5\\s*\\)*" +
      "|" +
        "\\(*\\s*5\\s*\\)*\\s*>=\\s*\\(*\\s*i\\s*\\)*" +
      ")" +
      "\\s*\\)\\s*\\{",
    flags: ""
  },

  // print i INSIDE the while block
  {
    type: "regex",
    id: "printI",
    label: "Print i using cout (inside the loop)",
    pattern:
      "\\bwhile\\s*\\([\\s\\S]*?\\)\\s*\\{[\\s\\S]*?" +
      "(?:std\\s*::\\s*)?cout\\s*<<[\\s\\S]*?\\bi\\b[\\s\\S]*?;" +
      "[\\s\\S]*?\\}",
    flags: ""
  },

  // increment i by 1 (more variants)
{
  type: "regex",
  id: "incrementI",
  label: "Increase i by 1",
  pattern:
    "\\bwhile\\s*\\([\\s\\S]*?\\)\\s*\\{[\\s\\S]*?" +
    "(?:" +
      "\\bi\\s*\\+\\+\\s*;" +                 // i++;
    "|" +
      "\\+\\+\\s*i\\s*;" +                    // ++i;
    "|" +
      "\\bi\\s*\\+=\\s*1\\s*;" +              // i += 1;
    "|" +
      "\\bi\\s*=\\s*i\\s*\\+\\s*1\\s*;" +     // i = i + 1;
    "|" +
      "\\bi\\s*=\\s*1\\s*\\+\\s*i\\s*;" +     // i = 1 + i;
    "|" +
      "\\bi\\s*\\+\\+" +                      // i++ used inside another statement (cout << i++)
    "|" +
      "\\+\\+\\s*i\\b" +                      // ++i used inside another statement
    ")" +
    "[\\s\\S]*?\\}",
  flags: ""
},

  // sanity: while block closes before return 0
  {
    type: "regex",
    id: "closeWhileBlock",
    label: "Close the while loop block",
    pattern:
      "\\bwhile\\s*\\([\\s\\S]*?\\{[\\s\\S]*?\\}[\\s\\S]*?\\breturn\\s+0\\s*;",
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
