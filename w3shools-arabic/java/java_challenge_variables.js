// java_variables_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "variables",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a <code class='w3-codespan'>String</code> variable named <code class='w3-codespan'>name</code> and set it to your name</li>" +
        "<li style='margin-top:8px'>Create an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>age</code> and set it to your age</li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>name</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>age</code></li>" +
        "</ol>" +
        "<p><b>Note:</b> Remember semicolons.</p>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Create String name\n" +
        "    // Create int age\n" +
        "\n" +
        "    // Print name\n" +
        "    // Print age\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    String name = \"John\";\n" +
        "    int age = 25;\n" +
        "\n" +
        "    System.out.println(name);\n" +
        "    System.out.println(age);\n" +
        "  }\n" +
        "}\n",

      requirements: [
        {
          type: "regex",
          id: "hasMainClass",
          label: "Create class <code class='w3-codespan'>Main</code>",
          pattern: "\\b(?:public\\s+)?class\\s+Main\\s*\\{",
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
          id: "hasNameVar",
          label: "Create <code class='w3-codespan'>String</code> <code class='w3-codespan'>name</code>",
          pattern: "^(?:(?!\\/\\/)[^\\n])*\\bString\\b\\s+[^;]*\\bname\\b",
          flags: "m"
        },
        {
          type: "regex",
          id: "setsNameVar",
          label: "Set <code class='w3-codespan'>name</code> value",
          pattern:
            "(?:\\bString\\b\\s+[^;]*\\bname\\s*=\\s*\"(?:\\\\.|[^\"\\\\])*\"\\s*(?:,|;))|(?:\\bname\\s*=\\s*\"(?:\\\\.|[^\"\\\\])*\"\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "hasAgeVar",
          label: "Create <code class='w3-codespan'>int</code> <code class='w3-codespan'>age</code>",
          pattern: "^(?:(?!\\/\\/)[^\\n])*\\bint\\b\\s+[^;]*\\bage\\b",
          flags: "m"
        },
        {
          type: "regex",
          id: "setsAgeVar",
          label: "Set <code class='w3-codespan'>age</code> value (0-125)",
          pattern:
            "(?:\\bint\\b\\s+[^;]*\\bage\\s*=\\s*(?:\\d|[1-9]\\d|1[01]\\d|12[0-5])\\s*(?:,|;))|(?:\\bage\\s*=\\s*(?:\\d|[1-9]\\d|1[01]\\d|12[0-5])\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "printsNameVar",
          label: "Print <code class='w3-codespan'>name</code> using <code class='w3-codespan'>println</code> or <code class='w3-codespan'>print</code>",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?:" +
            "(?:name|\"(?:\\\\.|[^\"\\\\])*\"\\s*\\+\\s*name|name\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\")(?:\\s*\\+\\s*(?:\"(?:\\\\.|[^\"\\\\])*\"|name|age))*" +
            "|" +
            "(?=[^;]*\\bname\\b)(?=[^;]*\\bage\\b)[^;]*" +
            ")\\s*\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printsAgeVar",
          label: "Print <code class='w3-codespan'>age</code> using <code class='w3-codespan'>println</code> or <code class='w3-codespan'>print</code>",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?:" +
            "(?:age|\"(?:\\\\.|[^\"\\\\])*\"\\s*\\+\\s*age|age\\s*\\+\\s*\"(?:\\\\.|[^\"\\\\])*\")(?:\\s*\\+\\s*(?:\"(?:\\\\.|[^\"\\\\])*\"|name|age))*" +
            "|" +
            "(?=[^;]*\\bage\\b)(?=[^;]*\\bname\\b)[^;]*" +
            ")\\s*\\)\\s*;",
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