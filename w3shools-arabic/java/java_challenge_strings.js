window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "strings",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a <code class='w3-codespan'>String</code> variable named <code class='w3-codespan'>message</code> and assign it a value</li>" +
        "<li style='margin-top:8px'>Print the message</li>" +
        "</ol>" +
        "<p><b>Note:</b> Strings must be written inside double quotes.</p>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Write your code here\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    String message = \"Hello World!\";\n" +
        "    System.out.println(message);\n" +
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
          id: "declaresMessage",
          label: "Declare <code class='w3-codespan'>String</code> <code class='w3-codespan'>message</code>",
          pattern: "\\bString\\b\\s+[^;]*\\bmessage\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsMessage",
          label: "Assign a value to <code class='w3-codespan'>message</code>",
          pattern:
            "(?:\\bString\\b\\s+[^;]*\\bmessage\\s*=\\s*\"(?:\\\\.|[^\"\\\\])*\"(?:\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\")*\\s*(?:,|;))" +
            "|" +
            "(?:\\bmessage\\s*=\\s*\"(?:\\\\.|[^\"\\\\])*\"(?:\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\")*\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "printsMessage",
          label: "Print the <code class='w3-codespan'>message</code>",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?:" +
            "message" +
            "|" +
            "\"(?:\\\\.|[^\"\\\\])*\"\\s*\\+\\s*message" +
            "|" +
            "message\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\"" +
            "|" +
            "\"(?:\\\\.|[^\"\\\\])*\"\\s*\\+\\s*message\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\"" +
            ")\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "closesMain",
          label: "Close the <code class='w3-codespan'>main()</code> method",
          pattern:
            "(?:(?:public|static)\\s+){2}void\\s+main[\\s\\S]*\\}[\\s\\S]*\\}",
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