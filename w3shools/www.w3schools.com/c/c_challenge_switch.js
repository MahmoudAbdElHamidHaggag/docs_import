const C_END_ESCAPES = "(?:\\\\(?:[abfnrtv\\\\'\"?]|[0-7]{1,3}|x[0-9A-Fa-f]+))*";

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
        "Move <code class='w3-codespan'>printf(\"Invalid choice\\n\")</code> into a <code class='w3-codespan'>default:</code> case." +
        "</li>" +
        "</ol>",

      starter:
        "#include <stdio.h>\n\nint main() {\n  int choice = 2;\n\n  // 1 = Coffee\n  // 2 = Tea\n\n  switch () {\n    case:\n      printf(\"You ordered Coffee\");\n      break;\n\n    case:\n      printf(\"You ordered Tea\");\n      break;\n\n      printf(\"Invalid choice\");\n  }\n\n  return 0;\n}\n",

      solution:
        "#include <stdio.h>\n\nint main() {\n  int choice = 1;\n\n  // 1 = Coffee\n  // 2 = Tea\n\n  switch (choice) {\n    case 1:\n      printf(\"You ordered Coffee\");\n      break;\n\n    case 2:\n      printf(\"You ordered Tea\");\n      break;\n\n    default:\n      printf(\"Invalid choice\");\n  }\n\n  return 0;\n}\n",

      requirements: [
        {
          type: "regex",
          id: "hasInclude",
          label: "Include <code class='w3-codespan'>stdio.h</code>",
          pattern: "^\\s*#\\s*include\\s*<\\s*stdio\\.h\\s*>",
          flags: "m"
        },

        {
          type: "regex",
          id: "hasMain",
          label: "Have <code class='w3-codespan'>int main()</code>",
          pattern: "\\bint\\s+main\\s*\\(\\s*(?:void\\s*)?\\)\\s*\\{",
          flags: ""
        },

        {
          type: "regex",
          id: "declaresChoice",
          label: "Declare <code class='w3-codespan'>int choice</code>",
          pattern: "\\bint\\s+choice\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsChoice",
          label: "Set <code class='w3-codespan'>choice</code> to Coffee (<code class='w3-codespan'>1</code>)",
          pattern:
            "(?:\\bint\\s+choice\\s*=\\s*1\\s*;)|(?:\\bchoice\\s*=\\s*1\\s*;)",
          flags: ""
        },

        {
          type: "regex",
          id: "usesSwitch",
          label: "Use <code class='w3-codespan'>switch(choice)</code>",
          pattern: "\\bswitch\\s*\\(\\s*choice\\s*\\)",
          flags: ""
        },

        {
          type: "regex",
          id: "coffeeCase",
          label: "Create Coffee <code class='w3-codespan'>case</code> (<code class='w3-codespan'>1</code>)",
          pattern: "\\bcase\\s+1\\s*:",
          flags: ""
        },
        {
          type: "regex",
          id: "teaCase",
          label: "Create Tea <code class='w3-codespan'>case</code> (<code class='w3-codespan'>2</code>)",
          pattern: "\\bcase\\s+2\\s*:",
          flags: ""
        },

        {
          type: "regex",
          id: "coffeeStructure",
          label: "<code class='w3-codespan'>case 1</code> prints <code class='w3-codespan'>\"You ordered Coffee\"</code>",
          pattern:
            "\\bcase\\s+1\\s*:[\\s\\S]*?" +
            `printf\\s*\\(\\s*"You ordered Coffee${C_END_ESCAPES}"\\s*\\)\\s*;` +
            "[\\s\\S]*?\\bbreak\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "teaStructure",
          label: "<code class='w3-codespan'>case 2</code> prints <code class='w3-codespan'>\"You ordered Tea\"</code>",
          pattern:
            "\\bcase\\s+2\\s*:[\\s\\S]*?" +
            `printf\\s*\\(\\s*"You ordered Tea${C_END_ESCAPES}"\\s*\\)\\s*;` +
            "[\\s\\S]*?\\bbreak\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "hasFirstBreak",
          label: "Missing <code class='w3-codespan'>break</code> statement",
          pattern: "\\bbreak\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "hasSecondBreak",
          label: "Missing <code class='w3-codespan'>break</code> statement",
          pattern: "\\bbreak\\s*;[\\s\\S]*\\bbreak\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "hasDefault",
          label: "Use <code class='w3-codespan'>default</code> case",
          pattern: "\\bdefault\\s*:",
          flags: ""
        },
        {
          type: "regex",
          id: "printsInvalid",
          label: "Print <code class='w3-codespan'>\"Invalid choice\"</code>",
          pattern: `printf\\s*\\(\\s*"Invalid choice${C_END_ESCAPES}"\\s*\\)\\s*;`,
          flags: ""
        },

        {
          type: "regex",
          id: "return0",
          label: "End with <code class='w3-codespan'>return 0;</code>",
          pattern: "\\breturn\\s+0\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "endsWithBrace",
          label: "End with a closing <code class='w3-codespan'>}</code>",
          pattern: "\\}\\s*$",
          flags: ""
        }

      ]
    }
  ]
};