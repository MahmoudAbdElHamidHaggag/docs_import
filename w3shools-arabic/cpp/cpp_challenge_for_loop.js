// cpp_for_loop_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "for_loop",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>for</code> loop, and: </li>" +
        "<ul style='margin-top:8px;margin-left:-20px!important'>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>i</code> to <code class='w3-codespan'>1</code></li>" +
        "<li style='margin-top:8px'>Run the loop as long as <code class='w3-codespan'>i</code> is less than or equal to <code class='w3-codespan'>5</code></li>" +
        "<li style='margin-top:8px'>Increase <code class='w3-codespan'>i</code> by <code class='w3-codespan'>1</code> in each loop</li>" +
        "<li style='margin-top:8px'>Inside the loop, print the value of <code class='w3-codespan'>i</code> using <code class='w3-codespan'>cout</code></li>" +
        "</ul></ol><br>",

      starter:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  // Write the for loop here\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  for (int i = 1; i <= 5; i++) {\n" +
        "    cout << i << \"\\n\";\n" +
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

  // Optional: allow i declared before OR in header (green check)
  {
    type: "regex",
    id: "hasI",
    label: "Declare i (either before the loop or inside the for loop)",
    pattern:
      "(?:" +
        "\\bint\\s+i\\s*(?:=\\s*[-]?\\d+\\s*)?;" +
      "|" +
        "\\bfor\\s*\\(\\s*int\\s+i\\b" +
      ")",
    flags: ""
  },

  // The for-loop header (robust forms)
  {
    type: "regex",
    id: "forLoop",
    label: "Use a for loop from 1 to 5 increasing by 1",
    pattern:
      "\\bfor\\s*\\(\\s*" +

        // init: int i = 1  OR  i = 1
        "(?:int\\s+)?i\\s*=\\s*1\\s*;\\s*" +

        // condition: i <= 5 (also allow 5 >= i) with optional parentheses
        "(?:" +
          "\\(*\\s*i\\s*\\)*\\s*<=\\s*\\(*\\s*5\\s*\\)*" +
        "|" +
          "\\(*\\s*5\\s*\\)*\\s*>=\\s*\\(*\\s*i\\s*\\)*" +
        ")" +
        "\\s*;\\s*" +

        // increment: i++ | ++i | i += 1 | i = i + 1 | i = 1 + i
        "(?:" +
          "i\\s*\\+\\+" +
        "|" +
          "\\+\\+\\s*i" +
        "|" +
          "i\\s*\\+=\\s*1" +
        "|" +
          "i\\s*=\\s*i\\s*\\+\\s*1" +
        "|" +
          "i\\s*=\\s*1\\s*\\+\\s*i" +
        ")" +

      "\\s*\\)\\s*\\{",
    flags: ""
  },

  // Ensure i is printed INSIDE the loop block
{
  type: "regex",
  id: "printIInsideLoop",
  label: "Inside the loop, print i using cout",
  pattern:
    "\\bfor\\s*\\([\\s\\S]*?\\)\\s*\\{[\\s\\S]*?" +
    "(?:std\\s*::\\s*)?cout\\s*<<[\\s\\S]*?\\bi\\b[\\s\\S]*?;" +
    "[\\s\\S]*?\\}",
  flags: ""
},

  // Ensure the for block closes before return 0;
  {
    type: "regex",
    id: "closeForBlock",
    label: "Close the for loop block (}) before return 0;",
    pattern:
      "\\bfor\\s*\\([\\s\\S]*?\\{[\\s\\S]*?\\}[\\s\\S]*?\\breturn\\s+0\\s*;",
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
    id: "endsWithBraceRegex",
    label: "End with a closing }",
    pattern: "\\}\\s*$",
    flags: ""
  }
]
    }
  ]
};
