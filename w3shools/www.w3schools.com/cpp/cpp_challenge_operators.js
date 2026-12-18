// cpp_operators_challenges.js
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
        "<li style='margin-top:8px'>Print the total cost using <code class='w3-codespan'>cout</code></li>" +
        "</ol>",

      starter:
        "#include <iostream>\nusing namespace std;\n\n" +
        "int main() {\n" +
        "  // Write itemPrice here\n" +
        "  // Write shippingCost here\n\n" +
        "  // Write sum here (itemPrice + shippingCost)\n\n" +
        "  // Print sum here\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\nusing namespace std;\n\nint main() {\n" +
        "  int itemPrice = 50;\n" +
        "  int shippingCost = 15;\n\n" +
        "  int sum = itemPrice + shippingCost;\n\n" +
        "  cout << sum;\n\n" +
        "  return 0;\n" +
        "}\n",

requirements: [
  // include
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
  // itemPrice (declare + assign)
  // --------------------
  {
    type: "regex",
    id: "declItemPrice",
    label: "Declare int itemPrice",
    // allow comma lists too: int itemPrice = 50, shippingCost = 15;
    pattern: "\\bint\\s+[^;\\n]*\\bitemPrice\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignItemPrice",
    label: "Assign a value to itemPrice",
    pattern:
      "(?:" +
        // initialization in declaration
        "\\bint\\s+[^;\\n]*\\bitemPrice\\b\\s*=\\s*[-]?\\d+[^;\\n]*;" +
      "|" +
        // later assignment
        "\\bitemPrice\\s*=\\s*[-]?\\d+\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // shippingCost (declare + assign)
  // --------------------
  {
    type: "regex",
    id: "declShippingCost",
    label: "Declare int shippingCost",
    pattern: "\\bint\\s+[^;\\n]*\\bshippingCost\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignShippingCost",
    label: "Assign a value to shippingCost",
    pattern:
      "(?:" +
        "\\bint\\s+[^;\\n]*\\bshippingCost\\b\\s*=\\s*[-]?\\d+[^;\\n]*;" +
      "|" +
        "\\bshippingCost\\s*=\\s*[-]?\\d+\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // sum declared
  // --------------------
  {
    type: "regex",
    id: "declSum",
    label: "Declare int sum",
    pattern: "\\bint\\s+[^;\\n]*\\bsum\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },

  // --------------------
  // sum calculated (robust)
  // --------------------
  {
    type: "regex",
    id: "assignSum",
    label: "Calculate sum using itemPrice + shippingCost",
    pattern:
      "(?:" +
        // direct: int sum = itemPrice + shippingCost; OR sum = ...; (either order, optional parens)
        "(?:\\bint\\s+sum\\s*=\\s*)?\\(?\\s*(?:itemPrice\\s*\\+\\s*shippingCost|shippingCost\\s*\\+\\s*itemPrice)\\s*\\)?\\s*;" +
      "|" +
        "\\bsum\\s*=\\s*\\(?\\s*(?:itemPrice\\s*\\+\\s*shippingCost|shippingCost\\s*\\+\\s*itemPrice)\\s*\\)?\\s*;" +
      "|" +
        // staged: sum = itemPrice; sum = sum + shippingCost;
        "\\bsum\\s*=\\s*itemPrice\\s*;[\\s\\S]*?\\bsum\\s*=\\s*sum\\s*\\+\\s*shippingCost\\s*;" +
      "|" +
        // staged swapped: sum = shippingCost; sum = sum + itemPrice;
        "\\bsum\\s*=\\s*shippingCost\\s*;[\\s\\S]*?\\bsum\\s*=\\s*sum\\s*\\+\\s*itemPrice\\s*;" +
      "|" +
        // compound: sum = itemPrice; sum += shippingCost;
        "\\bsum\\s*=\\s*itemPrice\\s*;[\\s\\S]*?\\bsum\\s*\\+=\\s*shippingCost\\s*;" +
      "|" +
        // compound swapped: sum = shippingCost; sum += itemPrice;
        "\\bsum\\s*=\\s*shippingCost\\s*;[\\s\\S]*?\\bsum\\s*\\+=\\s*itemPrice\\s*;" +
      ")",
    flags: ""
  },

  // --------------------
  // print sum with cout (same statement)
  // --------------------
  {
    type: "regex",
    id: "printSum",
    label: "Print sum with cout",
    pattern:
      "(?:^|[;\\n\\r])\\s*(?:std\\s*::\\s*)?cout\\s*<<[^;]*\\bsum\\b[^;]*;",
    flags: "m"
  },

  // return + brace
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
