// java_oop_classes_challenges.js
window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "oopClassesMainBasic",
      intro:
        "Inside the <code class='w3-codespan'>Main</code> class, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a <code class='w3-codespan'>String</code> variable named <code class='w3-codespan'>city</code> and set it to <code class='w3-codespan'>\"London\"</code></li>" +
        "<li style='margin-top:8px'>Create an <code class='w3-codespan'>int</code> variable named <code class='w3-codespan'>population</code> and set it to <code class='w3-codespan'>9000000</code></li>" +
        "<li style='margin-top:8px'>Inside <code class='w3-codespan'>main()</code>, create an object of <code class='w3-codespan'>Main</code> named <code class='w3-codespan'>myObj</code></li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>city</code> and <code class='w3-codespan'>population</code> using <code class='w3-codespan'>myObj</code></li>" +
        "</ol>",

      starter:
        "public class Main {\n" +
        "  // Create a String variable\n" +
        "  // Create an int variable\n" +
        "\n" +
        "  public static void main(String[] args) {\n" +
        "    // Create a Main object\n" +
        "    // Print city the object\n" +
        "    // Print population using the object\n" +
        "  }\n" +
        "}\n",

      solution:
        "public class Main {\n" +
        "  String city = \"London\";\n" +
        "  int population = 9000000;\n" +
        "\n" +
        "  public static void main(String[] args) {\n" +
        "    Main myObj = new Main();\n" +
        "    System.out.println(myObj.city);\n" +
        "    System.out.println(myObj.population);\n" +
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

        // city: declare + assign (allows String city = "London"; OR String city; then myObj.city = "London"; / city = "London";)
        {
          type: "regex",
          id: "declCity",
          label: "Declare String city",
          pattern: "\\bString\\s+city\\s*(?:;|=)",
          flags: ""
        },
        {
          type: "regex",
          id: "assignCity",
          label: "Set city to \"London\"",
          pattern: "\\b(?:myObj\\s*\\.\\s*)?city\\s*=\\s*\"London\"\\s*;",
          flags: ""
        },

        // population: declare + assign (allows int population = 9000000; OR int population; then myObj.population = 9000000; / population = 9000000;)
        {
          type: "regex",
          id: "declPopulation",
          label: "Declare int population",
          pattern: "\\bint\\s+population\\s*(?:;|=)",
          flags: ""
        },
        {
          type: "regex",
          id: "assignPopulation",
          label: "Set population to 9000000",
          pattern: "\\b(?:myObj\\s*\\.\\s*)?population\\s*=\\s*9000000\\s*;",
          flags: ""
        },

        {
          type: "regex",
          id: "createsObject",
          label: "Create Main myObj = new Main();",
          pattern: "\\bMain\\s+myObj\\s*=\\s*new\\s+Main\\s*\\(\\s*\\)\\s*;",
          flags: ""
        },

        // printing: allows print/println, concatenation, and printing both in one line
        {
          type: "regex",
          id: "printsCity",
          label: "Print myObj.city",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*[\\s\\S]*?\\bmyObj\\s*\\.\\s*city\\b[\\s\\S]*?\\)\\s*;",
          flags: ""
        },
        {
          type: "regex",
          id: "printsPopulation",
          label: "Print myObj.population",
          pattern:
            "System\\s*\\.\\s*out\\s*\\.\\s*print(?:ln)?\\s*\\(\\s*[\\s\\S]*?\\bmyObj\\s*\\.\\s*population\\b[\\s\\S]*?\\)\\s*;",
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
