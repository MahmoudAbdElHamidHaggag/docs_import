// java_method_parameters_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "methodParameters",
      intro:
        "Inside <code class='w3-codespan'>Main</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Fix the method <code class='w3-codespan'>welcomeMessage</code> so it takes a <code class='w3-codespan'>String</code> parameter named <code class='w3-codespan'>name</code></li>" +
        "<li style='margin-top:8px'>Call <code class='w3-codespan'>welcomeMessage()</code> with any name inside <code class='w3-codespan'>main()</code></li>" +
        "</ol>",
        
      starter:
        "public class Main {\n" +
        "  static void welcomeMessage() {\n" +
        "    System.out.println(\"Welcome to Java, \" + name);\n" +
        "  }\n" +
        "\n" +
        "  public static void main(String[] args) {\n" +
        "    // Call welcomeMessage here \n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  static void welcomeMessage(String name) {\n" +
        "    System.out.println(\"Welcome to Java, \" + name);\n" +
        "  }\n" +
        "\n" +
        "  public static void main(String[] args) {\n" +
        "    welcomeMessage(\"John\");\n" +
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

        {
          type: "regex",
          id: "declaresMethod",
          label: "Create welcomeMessage(String name) method",
          pattern:
            "\\bstatic\\s+void\\s+welcomeMessage\\s*\\(\\s*String\\s+name\\s*\\)\\s*\\{",
          flags: ""
        },
{
  type: "regex",
  id: "printsMessage",
  label: "Print a message using the name parameter",
  pattern:
    "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?=[^;]*\\bname\\b)(?=[^;]*\"(?:\\\\.|[^\"\\\\])*\")[^;]*\\)\\s*;",
  flags: ""
},

        {
          type: "regex",
          id: "callsMethod",
          label: "Call welcomeMessage() with a String",
          pattern: "\\bwelcomeMessage\\s*\\(\\s*\"[^\"]+\"\\s*\\)\\s*;",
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
