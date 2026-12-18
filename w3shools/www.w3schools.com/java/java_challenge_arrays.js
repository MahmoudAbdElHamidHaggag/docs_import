window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "arrays",
      intro:
        "Inside <code class='w3-codespan'>main()</code>, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Declare an <code class='w3-codespan'>int</code> array named <code class='w3-codespan'>numbers</code></li>" +
        "<li style='margin-top:8px'>Store the values <strong>1, 2, 3</strong> in the array (in that order)</li>" +
        "<li style='margin-top:8px'>Print the <strong>first element</strong> of the array</li>" +
        "</ol>" +
        "<p><b>Note:</b> Array indexes start at <code class='w3-codespan'>0</code>.</p>",

      starter:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    // Declare and initialize the array\n" +
        "\n" +
        "    // Print the first element\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  public static void main(String[] args) {\n" +
        "    int[] numbers = {1, 2, 3};\n" +
        "\n" +
        "    System.out.println(numbers[0]);\n" +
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

        // --- array declaration (supports: int[] numbers OR int numbers[]) ---
        {
          type: "regex",
          id: "declaresArray",
          label: "Declare an int array named numbers",
          pattern:
            "\\bint\\s*\\[\\s*\\]\\s*numbers\\b|\\bint\\s+numbers\\s*\\[\\s*\\]",
          flags: ""
        },

        // --- store values (supports: {1,2,3} OR new int[]{1,2,3} OR new int[3] + assignments) ---
{
  type: "regex",
  id: "initializesArray",
  label: "Store 1, 2, and 3 in the array",
  pattern:
    // Inline declaration with initializer
    "(?:\\bint\\s*(?:\\[\\s*\\]\\s*numbers|numbers\\s*\\[\\s*\\])\\s*=\\s*\\{\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\}\\s*;)" +
    "|" +
    // Inline with new int[]{...}
    "(?:\\bint\\s*(?:\\[\\s*\\]\\s*numbers|numbers\\s*\\[\\s*\\])\\s*=\\s*new\\s+int\\s*\\[\\s*\\]\\s*\\{\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\}\\s*;)" +
    "|" +
    // Separate assignment with new int[]{...}
    "(?:\\bnumbers\\s*=\\s*new\\s+int\\s*\\[\\s*\\]\\s*\\{\\s*1\\s*,\\s*2\\s*,\\s*3\\s*\\}\\s*;)" +
    "|" +
    // new int[3] + manual element assignments
    "(?:" +
      "\\bnumbers\\s*=\\s*new\\s+int\\s*\\[\\s*3\\s*\\]\\s*;[\\s\\S]*?" +
      "\\bnumbers\\s*\\[\\s*0\\s*\\]\\s*=\\s*1\\s*;[\\s\\S]*?" +
      "\\bnumbers\\s*\\[\\s*1\\s*\\]\\s*=\\s*2\\s*;[\\s\\S]*?" +
      "\\bnumbers\\s*\\[\\s*2\\s*\\]\\s*=\\s*3\\s*;" +
    ")",
  flags: ""
},

        // --- print first element (allows print/println and extra text/concatenation) ---
        {
          type: "regex",
          id: "printsFirstElement",
          label: "Print the first element of the array",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*[\\s\\S]*?\\bnumbers\\s*\\[\\s*0\\s*\\][\\s\\S]*?\\)\\s*;",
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
