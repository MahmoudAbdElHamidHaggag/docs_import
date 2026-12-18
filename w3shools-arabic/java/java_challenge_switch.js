// java_switch_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "switchOrder",
      intro:
        "A customer wants to order Coffee." +
        "<p>The code in the editor is incomplete. Fix it by inserting the missing values so the program prints the correct order.</p>" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Change <code class='w3-codespan'>choice</code> to the correct number for Coffee (see the comments).</li>" +
        "<li style='margin-top:8px'>Insert <code class='w3-codespan'>choice</code> inside <code class='w3-codespan'>switch()</code>.</li>" +
        "<li style='margin-top:8px'>Replace each <code class='w3-codespan'>case:</code> with the correct number.</li>" +
        "<li style='margin-top:8px'>Use two <code class='w3-codespan'>break</code> statements (one for each case).</li>" +
        "<li style='margin-top:8px'>Move <code class='w3-codespan'>System.out.println(\"Invalid choice\")</code> into a <code class='w3-codespan'>default:</code> case.</li>" +
        "</ol>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int choice = 2;\n" +
        "\n" +
        "    // 1 = Coffee\n" +
        "    // 2 = Tea\n" +
        "\n" +
        "    switch () {\n" +
        "      case:\n" +
        "        System.out.println(\"You ordered Coffee\");\n" +
        "\n" +
        "      case:\n" +
        "        System.out.println(\"You ordered Tea\");\n" +
        "\n" +
        "        System.out.println(\"Invalid choice\");\n" +
        "    }\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int choice = 1;\n" +
        "\n" +
        "    // 1 = Coffee\n" +
        "    // 2 = Tea\n" +
        "\n" +
        "    switch (choice) {\n" +
        "      case 1:\n" +
        "        System.out.println(\"You ordered Coffee\");\n" +
        "        break;\n" +
        "\n" +
        "      case 2:\n" +
        "        System.out.println(\"You ordered Tea\");\n" +
        "        break;\n" +
        "\n" +
        "      default:\n" +
        "        System.out.println(\"Invalid choice\");\n" +
        "    }\n" +
        "  }\n" +
        "}\n",

      requirements: [
        {
          type: "regex",
          id: "hasMainClass",
          label: "Create class <code class='w3-codespan'>Main</code>",
          pattern: "(?:public\\s+)?class\\s+Main\\s*\\{",
          flags: ""
        },
        {
          type: "regex",
          id: "hasMainMethod",
          label: "Have <code class='w3-codespan'>main</code> method",
          pattern:
            "(?:(?:public|static)\\s+){2}void\\s+main\\s*\\(\\s*String\\s*(?:\\[\\s*\\]\\s*\\w+|\\w+\\s*\\[\\s*\\]|\\.\\.\\.\\s*\\w+)\\s*\\)\\s*\\{",
          flags: ""
        },
        {
          type: "regex",
          id: "declChoice",
          label: "Declare <code class='w3-codespan'>int</code> <code class='w3-codespan'>choice</code>",
          pattern: "\\bint\\s+choice\\s*(?:;|=)",
          flags: ""
        },
        {
          type: "regex",
          id: "assignChoice",
          label: "Set <code class='w3-codespan'>choice</code> to <code class='w3-codespan'>1</code> (Coffee)",
          pattern: "\\bchoice\\s*=\\s*1\\s*;",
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
          label: "Create Coffee <code class='w3-codespan'>case 1:</code>",
          pattern: "\\bcase\\s+1\\s*:",
          flags: ""
        },
        {
          type: "regex",
          id: "teaCase",
          label: "Create Tea <code class='w3-codespan'>case 2:</code>",
          pattern: "\\bcase\\s+2\\s*:",
          flags: ""
        },
        {
          type: "regex",
          id: "coffeeStructure",
          label: "<code class='w3-codespan'>case 1:</code> should print <code class='w3-codespan'>\"You ordered Coffee\"</code>",
          pattern:
            "\\bcase\\s+1\\s*:[\\s\\S]*?" +
            "System\\s*\\.\\s*out\\s*\\.\\s*println\\s*\\(\\s*\"You ordered Coffee(?:\\\\n)?\"\\s*\\)\\s*;[\\s\\S]*?" +
            "\\bbreak\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "teaStructure",
          label: "<code class='w3-codespan'>case 2:</code> should print <code class='w3-codespan'>\"You ordered Tea\"</code>",
          pattern:
            "\\bcase\\s+2\\s*:[\\s\\S]*?" +
            "System\\s*\\.\\s*out\\s*\\.\\s*println\\s*\\(\\s*\"You ordered Tea(?:\\\\n)?\"\\s*\\)\\s*;[\\s\\S]*?" +
            "\\bbreak\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "hasFirstBreak",
          label: "Use the first <code class='w3-codespan'>break</code> statement",
          pattern: "\\bbreak\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "hasSecondBreak",
          label: "Use the second <code class='w3-codespan'>break</code> statement",
          pattern: "\\bbreak\\s*;[\\s\\S]*\\bbreak\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "hasDefault",
          label: "Use <code class='w3-codespan'>default:</code> case",
          pattern: "\\bdefault\\s*:",
          flags: ""
        },
        {
          type: "regex",
          id: "defaultStructure",
          label: "<code class='w3-codespan'>default:</code> prints <code class='w3-codespan'>\"Invalid choice\"</code>",
          pattern:
            "\\bdefault\\s*:[\\s\\S]*?" +
            "System\\s*\\.\\s*out\\s*\\.\\s*println\\s*\\(\\s*\"Invalid choice(?:\\\\n)?\"\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "closesSwitch",
          label: "Close the <code class='w3-codespan'>switch</code> block",
          pattern:
            "\\}\\s*(?=\\}\\s*(?:(?:\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)\\s*)*$)",
          flags: ""
        },
        {
          type: "regex",
          id: "closesMain",
          label: "Close the <code class='w3-codespan'>main()</code> method",
          pattern:
            "\\}\\s*(?=\\}\\s*(?:(?:\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)\\s*)*$)",
          flags: ""
        },
        {
          type: "regex",
          id: "closesClass",
          label: "End the program with <code class='w3-codespan'>}</code>",
          pattern:
            "\\}\\s*(?:(?:\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)\\s*)*$",
          flags: ""
        }
      ]
    }
  ]
};