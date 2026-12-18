window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "class_properties",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a class <code class='w3-codespan'>Student</code> with an <code class='w3-codespan'>__init__</code> that takes <code class='w3-codespan'>name</code> and <code class='w3-codespan'>grade</code>, and stores them as properties</li>" +
        "<li style='margin-top:8px'>Create an object <code class='w3-codespan'>s1</code> with name <strong>\"Anna\"</strong> and grade <strong>\"A\"</strong></li>" +
        "<li style='margin-top:8px'>Print the grade of <code class='w3-codespan'>s1</code></li>" +
        "<li style='margin-top:8px'>Change the grade of <code class='w3-codespan'>s1</code> to <strong>\"B\"</strong></li>" +
        "<li style='margin-top:8px'>Print the updated grade</li>" +
        "</ol>",
      starter:
        "# Create the Student class\n\n\n\n\n" +
        "# Create an object\n\n" +
        "# Print the grade\n\n" +
        "# Change the grade\n\n" +
        "# Print the updated grade\n\n",
      solution:
        "# Create the Student class\n" +
        "class Student:\n" +
        "  def __init__(self, name, grade):\n" +
        "    self.name = name\n" +
        "    self.grade = grade\n\n" +
        "# Create an object\n" +
        "s1 = Student(\"Anna\", \"A\")\n\n" +
        "# Print the grade\n" +
        "print(s1.grade)\n\n" +
        "# Change the grade\n" +
        "s1.grade = \"B\"\n\n" +
        "# Print the updated grade\n" +
        "print(s1.grade)\n",
      requirements: [
        { type: "regex", id: "hasClass", label: "Create class <code class=\"w3-codespan\">Student</code>", pattern: "^[^#\\n]*class\\s+Student\\s*:", flags: "m", linePattern: "class\\s+Student\\s*:", lineFlags: "" },
        { type: "regex", id: "hasInit", label: "Add <code class=\"w3-codespan\">__init__</code> with name and grade", pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*self\\s*,\\s*name\\s*,\\s*grade\\s*\\)", flags: "m", linePattern: "def\\s+__init__\\s*\\(|self\\.name\\s*=|self\\.grade\\s*=\\s*grade", lineFlags: "" },
        { type: "regex", id: "hasObj", label: "Create <code class=\"w3-codespan\">s1 = Student(\"Anna\", \"A\")</code>", pattern: "^[^#\\n]*s1\\s*=\\s*Student\\s*\\(\\s*[\"']Anna[\"']\\s*,\\s*[\"']A[\"']\\s*\\)", flags: "m", linePattern: "s1\\s*=\\s*Student\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasPrint1", label: "Print <code class=\"w3-codespan\">s1.grade</code>", pattern: "^[^#\\n]*print\\s*\\(\\s*s1\\.grade\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*s1\\.grade\\s*\\)", lineFlags: "" },
        { type: "regex", id: "hasChange", label: "Change grade to <strong>\"B\"</strong>", pattern: "^[^#\\n]*s1\\.grade\\s*=\\s*[\"']B[\"']", flags: "m", linePattern: "s1\\.grade\\s*=\\s*[\"']B[\"']", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*def\\s+__init__\\s*\\(\\s*name", flags: "m", msg: "The first parameter of <code class='w3-codespan'>__init__</code> must be <code class='w3-codespan'>self</code>." },
        { pattern: "^\\s*#\\s*(print|import|class|def|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
