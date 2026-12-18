// cpp_arrays_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "arrays",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> array named <code class='w3-codespan'>numbers</code> with 5 elements</li>" +
        "<li style='margin-top:8px'>Set the first element (<code class='w3-codespan'>numbers[0]</code>) to <code class='w3-codespan'>10</code></li>" +
        "<li style='margin-top:8px'>Set the last element (<code class='w3-codespan'>numbers[4]</code>) to <code class='w3-codespan'>50</code></li>" +
        "<li style='margin-top:8px'>Print the first and last element using <code class='w3-codespan'>cout</code></li>" +
        "</ol>",

      starter:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  // 1) Declare an int array named numbers with 5 elements\n\n" +
        "  // 2) Set numbers[0] to 10\n" +
        "  // 3) Set numbers[4] to 50\n\n" +
        "  // 4) Print numbers[0]\n" +
        "  // 5) Print numbers[4]\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  int numbers[5];\n\n" +
        "  numbers[0] = 10;\n" +
        "  numbers[4] = 50;\n\n" +
        "  cout << numbers[0];\n" +
        "  cout << numbers[4];\n\n" +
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
  // Declare int numbers[5] (allow plain or initialized)
  // --------------------
  {
    type: "regex",
    id: "declArray",
    label: "Declare an int array named numbers with 5 elements",
    pattern:
      "\\bint\\s+numbers\\s*\\[\\s*5\\s*\\]\\s*" +
      "(?:" +
        // no init: int numbers[5];
        ";" +
      "|" +
        // equals init: int numbers[5] = {...};
        "=\\s*\\{[\\s\\S]*?\\}\\s*;" +
      "|" +
        // brace init: int numbers[5]{...};
        "\\{[\\s\\S]*?\\}\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // Ensure first element becomes 10
  // Accept either assignment OR initializer containing 10 in first position
  // --------------------
  {
    type: "regex",
    id: "setFirst",
    label: "Set numbers[0] to 10",
    pattern:
      "(?:" +
        // assignment: numbers[0] = 10;
        "\\bnumbers\\s*\\[\\s*0\\s*\\]\\s*=\\s*10\\s*;" +
      "|" +
        // initializer: int numbers[5] = {10, ...};
        "\\bint\\s+numbers\\s*\\[\\s*5\\s*\\]\\s*(?:=\\s*)?\\{\\s*10\\s*(?:,|\\})" +
      ")",
    flags: ""
  },

  // --------------------
  // Ensure last element becomes 50
  // Accept numbers[4] = 50; OR numbers[5-1] = 50; OR initializer last value 50
  // --------------------
  {
    type: "regex",
    id: "setLast",
    label: "Set the last element to 50",
    pattern:
      "(?:" +
        // direct: numbers[4] = 50;
        "\\bnumbers\\s*\\[\\s*4\\s*\\]\\s*=\\s*50\\s*;" +
      "|" +
        // computed index: numbers[5-1] = 50; (allow spaces)
        "\\bnumbers\\s*\\[\\s*5\\s*-\\s*1\\s*\\]\\s*=\\s*50\\s*;" +
      "|" +
        // initializer where the LAST element is 50:
        // int numbers[5] = { ... , 50 };
        "\\bint\\s+numbers\\s*\\[\\s*5\\s*\\]\\s*(?:=\\s*)?\\{[\\s\\S]*?\\b50\\s*\\}\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // Print numbers[0] and numbers[4] (either in separate couts or same cout)
  // We keep two checks for green borders, but each one just requires that index appears in a cout statement.
  // --------------------
  {
    type: "regex",
    id: "printFirst",
    label: "Print numbers[0] with cout",
    pattern:
      "(?:^|[;\\n\\r])\\s*(?:std\\s*::\\s*)?cout\\s*<<[^;]*numbers\\s*\\[\\s*0\\s*\\][^;]*;",
    flags: "m"
  },
  {
    type: "regex",
    id: "printLast",
    label: "Print numbers[4] with cout",
    pattern:
      "(?:^|[;\\n\\r])\\s*(?:std\\s*::\\s*)?cout\\s*<<[^;]*numbers\\s*\\[\\s*4\\s*\\][^;]*;",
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
