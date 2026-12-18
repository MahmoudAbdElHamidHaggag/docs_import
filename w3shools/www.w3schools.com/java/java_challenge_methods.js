// java_methods_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "methods",
      intro:
        "Inside <code class='w3-codespan'>Main</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a method named <code class='w3-codespan'>welcomeMessage</code></li>" +
        "<li style='margin-top:8px'>The method should print <strong>Welcome to Java!</strong></li>" +
        "<li style='margin-top:8px'>Call <code class='w3-codespan'>welcomeMessage()</code> inside <code class='w3-codespan'>main()</code></li>" +
        "</ol>" +
        "<p><b>Note:</b> The method must be <code class='w3-codespan'>static</code>.</p>",

      starter:
        "public class Main {\n" +
        "  // Create a method named welcomeMessage\n" +
        "\n" +
        "  public static void main(String[] args) {\n" +
        "    // Call the welcome method here\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  static void welcomeMessage() {\n" +
        "    System.out.println(\"Welcome to Java!\");\n" +
        "  }\n" +
        "\n" +
        "  public static void main(String[] args) {\n" +
        "    welcomeMessage();\n" +
        "  }\n" +
        "}\n",

      requirements: [
        {
          type: "regex",
          id: "hasMainClass",
          label: "Create class Main",
          pattern: "(?:public\\s+)?class\\s+Main\\s*\\{",
          flags: ""
        },

        {
          type: "regex",
          id: "hasMainMethod",
          label: "Have main method",
          pattern:
            "(?:(?:public|static)\\s+){2}void\\s+main\\s*\\(\\s*String\\s*(?:\\[\\s*\\]\\s*\\w+|\\w+\\s*\\[\\s*\\]|\\.\\.\\.\\s*\\w+)\\s*\\)\\s*\\{",
          flags: ""
        },

        // Allow: static void welcomeMessage() { ... } OR public static void welcomeMessage() { ... }
        {
          type: "regex",
          id: "declaresMethod",
          label: "Create static welcomeMessage() method",
          pattern:
            "\\b(?:public\\s+)?static\\s+void\\s+welcomeMessage\\s*\\(\\s*\\)\\s*\\{",
          flags: ""
        },

        // Require printing inside welcomeMessage() (allows print or println, and optional \n in the string)
        {
          type: "regex",
          id: "printsMessage",
          label: "Print \"Welcome to Java!\" inside welcomeMessage()",
          pattern:
            "\\bwelcomeMessage\\s*\\(\\s*\\)\\s*\\{[\\s\\S]*?System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*\"Welcome to Java!(?:\\\\n)?\"\\s*\\)\\s*;[\\s\\S]*?\\}",
          flags: ""
        },

        // Ensure the call happens inside main()
        {
          type: "regex",
          id: "callsMethod",
          label: "Call welcomeMessage() in main",
          pattern:
            "\\bvoid\\s+main\\s*\\(\\s*String\\s*(?:\\[\\s*\\]\\s*\\w+|\\w+\\s*\\[\\s*\\]|\\.\\.\\.\\s*\\w+)\\s*\\)\\s*\\{[\\s\\S]*?\\bwelcomeMessage\\s*\\(\\s*\\)\\s*;[\\s\\S]*?\\}",
          flags: ""
        },

        {
          type: "regex",
          id: "closesMain",
          label: "Close the main() method",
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
        },
      ]
    }
  ]
};
