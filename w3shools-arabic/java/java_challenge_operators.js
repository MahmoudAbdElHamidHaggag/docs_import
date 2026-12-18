// java_operators_challenges.js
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
        "<li style='margin-top:8px'>Print the total cost (<code class='w3-codespan'>sum</code>)</li>" +
        "</ol>" +
        "<p><b>Tip:</b> Use the <code class='w3-codespan'>+</code> operator.</p>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Write itemPrice here\n" +
        "    // Write shippingCost here\n" +
        "    // Write sum here (itemPrice + shippingCost)\n\n" +
        "    // Print sum here\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int itemPrice = 50;\n" +
        "    int shippingCost = 10;\n" +
        "    int sum = itemPrice + shippingCost;\n" +
        "\n" +
        "    System.out.println(sum);\n" +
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
          id: "declaresItemPrice",
          label: "Declare <code class='w3-codespan'>int</code> <code class='w3-codespan'>itemPrice</code>",
          pattern: "\\bint\\b\\s+[^;]*\\bitemPrice\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsItemPrice",
          label: "Assign a valid value to <code class='w3-codespan'>itemPrice</code>",
          pattern:
            "(?:\\bint\\b\\s+[^;]*\\bitemPrice\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*(?:,|;))|(?:\\bitemPrice\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "declaresShippingCost",
          label: "Declare <code class='w3-codespan'>int</code> <code class='w3-codespan'>shippingCost</code>",
          pattern: "\\bint\\b\\s+[^;]*\\bshippingCost\\b",
          flags: ""
        },
        {
          type: "regex",
          id: "assignsShippingCost",
          label: "Assign a valid value to <code class='w3-codespan'>shippingCost</code>",
          pattern:
            "(?:\\bint\\b\\s+[^;]*\\bshippingCost\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*(?:,|;))|(?:\\bshippingCost\\s*=\\s*(?:-?\\d[\\d_]*|0x[0-9a-fA-F_]+|0b[01_]+)\\s*;)",
          flags: ""
        },
        {
          type: "regex",
          id: "declaresSum",
          label: "Create <code class='w3-codespan'>int</code> <code class='w3-codespan'>sum</code>",
          pattern: "\\bint\\s+sum\\b",
          flags: ""
        },
{
  type: "regex",
  id: "calculatesSum",
  label: "Add <code class='w3-codespan'>itemPrice</code> and <code class='w3-codespan'>shippingCost</code> (use <code class='w3-codespan'>+</code>) and store in <code class='w3-codespan'>sum</code>",
  pattern:
    "(?:" +
    "(?:\\bint\\s+sum\\s*=\\s*|\\bsum\\s*=\\s*)\\(?\\s*(?:itemPrice\\s*\\+\\s*shippingCost|shippingCost\\s*\\+\\s*itemPrice)\\s*\\)?\\s*;" +
    "|" +
    "\\bsum\\s*=\\s*itemPrice\\s*;[\\s\\S]*?\\bsum\\s*=\\s*sum\\s*\\+\\s*shippingCost\\s*;" +
    "|" +
    "\\bsum\\s*=\\s*shippingCost\\s*;[\\s\\S]*?\\bsum\\s*=\\s*sum\\s*\\+\\s*itemPrice\\s*;" +
    "|" +
    "\\bsum\\s*=\\s*itemPrice\\s*;[\\s\\S]*?\\bsum\\s*\\+=\\s*shippingCost\\s*;" +
    "|" +
    "\\bsum\\s*=\\s*shippingCost\\s*;[\\s\\S]*?\\bsum\\s*\\+=\\s*itemPrice\\s*;" +
    ")",
  flags: ""
},        {
          type: "regex",
          id: "printsSum",
          label: "Print the total cost (<code class='w3-codespan'>sum</code>)",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*(?:sum\\s*|(?:[^;]*\\+\\s*)?sum(?:\\s*\\+[^;]*)?)\\s*\\)\\s*;",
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