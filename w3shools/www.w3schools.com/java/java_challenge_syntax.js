// java_syntax_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "syntax",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following step:" +
        "<ul style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Print <strong>&quot;Hello, Java!&quot;</strong></li>" +
        "</ul>" +
        "<p style='margin-bottom:0'><b>Note:</b> Remember to end a statement with semicolon.</p>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Write your code here\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    System.out.println(\"Hello, Java!\");\n" +
        "  }\n" +
        "}",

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
          id: "hasPrint",
          label: "Print \"Hello, Java!\" using <code class='w3-codespan'>System.out.println</code>",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*\"\\s*Hello,\\s*Java!?\\s*\"\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "closesMain",
          label: "Close the <code class='w3-codespan'>main()</code> method",
          pattern:
            "(?:(?:public|static)\\s+){2}void\\s+main\\s*\\(\\s*String\\s*(?:\\[\\s*\\]\\s*\\w+|\\w+\\s*\\[\\s*\\]|\\.\\.\\.\\s*\\w+)\\s*\\)\\s*\\{[\\s\\S]*\\}[\\s\\S]*\\}",
          flags: ""
        },
        {
          type: "regex",
          id: "closesClass",
          label: "End the program with <code class='w3-codespan'>}</code>",
          pattern: "\\}\\s*$",
          flags: ""
        }
      ]
    }
  ]
};