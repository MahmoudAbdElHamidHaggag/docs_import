const CPP_END_ESCAPES = "(?:\\\\(?:[abfnrtv\\\\'\"?]|[0-7]{1,3}|x[0-9A-Fa-f]+))*";

window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "fix_switch",
      intro:
        "A customer wants to order <strong>Coffee</strong>." +
        "<br><br>" +
        "The code in the editor is incomplete." +
        " Fix it by inserting the missing values so the program prints the correct order." +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>" +
        "Change <code class='w3-codespan'>choice</code> to the correct number for Coffee (see the comments)." +
        "</li>" +
        "<li style='margin-top:8px'>" +
        "Insert <code class='w3-codespan'>choice</code> inside <code class='w3-codespan'>switch()</code>." +
        "</li>" +
        "<li style='margin-top:8px'>" +
        "Replace each <code class='w3-codespan'>case:</code> with the correct number based on the comments above." +
        "</li>" +
        "<li style='margin-top:8px'>" +
        "Move <code class='w3-codespan'>cout &lt;&lt; \"Invalid choice\"</code> into a <code class='w3-codespan'>default:</code> case." +
        "</li>" +
        "</ol>",

      starter:
        "#include <iostream>\n" +
        "using namespace std;\n\n" +
        "int main() {\n" +
        "  int choice = 2;\n\n" +
        "  // 1 = Coffee\n" +
        "  // 2 = Tea\n\n" +
        "  switch () {\n" +
        "    case:\n" +
        "      cout << \"You ordered Coffee\";\n" +
        "      break;\n\n" +
        "    case:\n" +
        "      cout << \"You ordered Tea\";\n" +
        "      break;\n\n" +
        "      cout << \"Invalid choice\";\n" +
        "  }\n\n" +
        "  return 0;\n" +
        "}\n",

      solution:
        "#include <iostream>\n" +
        "using namespace std;\n\n" +
        "int main() {\n" +
        "  int choice = 1;\n\n" +
        "  // 1 = Coffee\n" +
        "  // 2 = Tea\n\n" +
        "  switch (choice) {\n" +
        "    case 1:\n" +
        "      cout << \"You ordered Coffee\";\n" +
        "      break;\n\n" +
        "    case 2:\n" +
        "      cout << \"You ordered Tea\";\n" +
        "      break;\n\n" +
        "    default:\n" +
        "      cout << \"Invalid choice\";\n" +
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

  // --- choice (declare + set to 1) ---
  {
    type: "regex",
    id: "declaresChoice",
    label: "Declare int choice",
    // allow comma decls too
    pattern: "\\bint\\s+[^;\\n]*\\bchoice\\b[^;\\n]*(?:[;=,])",
    flags: ""
  },
  {
    type: "regex",
    id: "assignsChoice",
    label: "Set choice to Coffee (1)",
    pattern:
      "(?:" +
        // int choice = 1; (including comma decls)
        "\\bint\\s+[^;\\n]*\\bchoice\\b\\s*=\\s*1[^;\\n]*;" +
      "|" +
        // int choice{1};
        "\\bint\\s+choice\\s*\\{\\s*1\\s*\\}\\s*;" +
      "|" +
        // int choice(1);
        "\\bint\\s+choice\\s*\\(\\s*1\\s*\\)\\s*;" +
      "|" +
        // later assignment
        "\\bchoice\\s*=\\s*1\\s*;" +
      ")",
    flags: ""
  },

  {
    type: "regex",
    id: "usesSwitch",
    label: "Use switch(choice)",
    pattern: "\\bswitch\\s*\\(\\s*choice\\s*\\)",
    flags: ""
  },

  {
    type: "regex",
    id: "coffeeCase",
    label: "Create Coffee case (1)",
    pattern: "\\bcase\\s+1\\s*:",
    flags: ""
  },
  {
    type: "regex",
    id: "teaCase",
    label: "Create Tea case (2)",
    pattern: "\\bcase\\s+2\\s*:",
    flags: ""
  },

{
  type: "regex",
  id: "coffeeStructure",
  label: "case 1 prints \"You ordered Coffee\"",
  pattern:
    "\\bcase\\s+1\\s*:[\\s\\S]*?" +
      "(?:std\\s*::\\s*)?cout\\s*<<\\s*" +
      `"You ordered Coffee${CPP_END_ESCAPES}"\\s*` +
      "(?:<<\\s*(?:(?:std\\s*::\\s*)?endl|\"\\\\n\"|'\\\\n')\\s*)?;" +
      "[\\s\\S]*?\\bbreak\\s*;",
  flags: ""
}
,
{
  type: "regex",
  id: "teaStructure",
  label: "case 2 prints \"You ordered Tea\"",
  pattern:
    "\\bcase\\s+2\\s*:[\\s\\S]*?" +
      "(?:std\\s*::\\s*)?cout\\s*<<\\s*" +
      `"You ordered Tea${CPP_END_ESCAPES}"\\s*` +
      "(?:<<\\s*(?:(?:std\\s*::\\s*)?endl|\"\\\\n\"|'\\\\n')\\s*)?;" +
      "[\\s\\S]*?\\bbreak\\s*;",
  flags: ""
}
,

  // --- break checks (engine-safe, like C) ---
  {
    type: "regex",
    id: "hasFirstBreak",
    label: "Missing break statement",
    pattern: "\\bbreak\\s*;",
    flags: ""
  },
  {
    type: "regex",
    id: "hasSecondBreak",
    label: "Missing break statement",
    pattern: "\\bbreak\\s*;[\\s\\S]*\\bbreak\\s*;",
    flags: ""
  },

  {
    type: "regex",
    id: "hasDefault",
    label: "Use default case",
    pattern: "\\bdefault\\s*:",
    flags: ""
  },
  {
    type: "regex",
    id: "printsInvalid",
    label: "Print \"Invalid choice\"",
    pattern:
      `(?:std\\s*::\\s*)?cout\\s*<<\\s*` +
      `"Invalid choice${CPP_END_ESCAPES}"\\s*` +
      `(?:<<\\s*(?:(?:std\\s*::\\s*)?endl|"\\\\n"|'\\\\n')\\s*)?;`,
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
