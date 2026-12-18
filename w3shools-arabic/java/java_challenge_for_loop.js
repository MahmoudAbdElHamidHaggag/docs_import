// java_for_loop_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "for_loop",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare <code class='w3-codespan'>int i</code> (either before the loop or inside the <code class='w3-codespan'>for</code>)</li>" +
        "<li style='margin-top:8px'>Use a <code class='w3-codespan'>for</code> loop, and:</li>" +
        "<ul style='margin-top:8px;margin-left:-20px!important'>" +
        "<li style='margin-top:8px'>Set <code class='w3-codespan'>i = 1</code></li>" +
        "<li style='margin-top:8px'>Run the loop while <code class='w3-codespan'>i <= 5</code></li>" +
        "<li style='margin-top:8px'>Increase <code class='w3-codespan'>i</code> each time</li>" +
        "<li style='margin-top:8px'>Inside the loop, print <code class='w3-codespan'>i</code></li>" +
        "</ul></ol><br>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Write the for loop here\n" +
        "\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int i;\n" +
        "\n" +
        "    for (i = 1; i <= 5; i++) {\n" +
        "      System.out.println(i);\n" +
        "    }\n" +
        "  }\n" +
        "}\n",

      requirements: [
        // class Main
        {
          type: "regex",
          id: "hasClassMain",
          label: "Have: public class Main",
          pattern: "\\bpublic\\s+class\\s+Main\\s*\\{",
          flags: ""
        },

        // main method
        {
          type: "regex",
          id: "hasMainMethod",
          label: "Have: public static void main(String[] args)",
          pattern:
            "\\bpublic\\s+static\\s+void\\s+main\\s*\\(\\s*String\\s*\\[\\s*\\]\\s*args\\s*\\)\\s*\\{",
          flags: ""
        },

        // i declared either before the loop OR inside the for(...)
        {
          type: "regex",
          id: "hasI",
          label: "Declare int i (before the loop or inside the for loop)",
          pattern:
            "(?:\\bint\\s+i\\s*(?:=\\s*[-]?\\d+\\s*)?\\s*;)" +
            "|" +
            "(?:\\bfor\\s*\\(\\s*int\\s+i\\b)",
          flags: ""
        },

        {
          type: "regex",
          id: "forLoop",
          label: "Use a for loop with i = 1; i <= 5; and increase i",
          pattern:
            "\\bfor\\s*\\(" +
              "\\s*(?:int\\s+)?i\\s*=\\s*1\\s*;" +                 // init
              "\\s*i\\s*<=\\s*5\\s*;" +                           // condition
              "\\s*(?:" +                                         // increment
                "i\\s*\\+\\+" +
                "|\\+\\+\\s*i" +
                "|i\\s*\\+=\\s*1" +
                "|i\\s*=\\s*i\\s*\\+\\s*1" +
              ")\\s*" +
            "\\)",
          flags: ""
        },

{
  type: "regex",
  id: "printI",
  label: "Print i inside the for loop",
  pattern:
    "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*[^;]*?\\bi\\b[^+;]*?\\)\\s*;",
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
          id: "endsWithBrace",
          label: "End with a closing }",
          pattern:
            "\\}\\s*(?:(?:\\/\\/[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)\\s*)*$",
          flags: ""
        }
      ]
    }
  ]
};
