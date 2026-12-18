window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "iterators",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a tuple called <code class='w3-codespan'>mytuple</code> with the values <strong>\"apple\"</strong>, <strong>\"banana\"</strong>, <strong>\"cherry\"</strong></li>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>myit</code> and use <code class='w3-codespan'>iter()</code> on the tuple</li>" +
        "<li style='margin-top:8px'>Print the first item using <code class='w3-codespan'>next()</code></li>" +
        "</ol>",
      starter:
        "# Create a tuple\n\n" +
        "# Create an iterator\n\n" +
        "# Print the first item\n\n",
      solution:
        "# Create a tuple\n" +
        "mytuple = (\"apple\", \"banana\", \"cherry\")\n\n" +
        "# Create an iterator\n" +
        "myit = iter(mytuple)\n\n" +
        "# Print the first item\n" +
        "print(next(myit))\n",
      requirements: [
        { type: "regex", id: "hasTuple", label: "Create tuple <code class=\"w3-codespan\">mytuple</code>", pattern: "^[^#\\n]*mytuple\\s*=\\s*\\(", flags: "m", linePattern: "mytuple\\s*=\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasIter", label: "Create iterator using <code class=\"w3-codespan\">iter()</code>", pattern: "^[^#\\n]*mytuple\\s*=\\s*\\([\\s\\S]*^[^#\\n]*myit\\s*=\\s*iter\\s*\\(\\s*mytuple\\s*\\)", flags: "m", linePattern: "myit\\s*=\\s*iter\\s*\\(", lineFlags: "" },
        { type: "regex", id: "hasNext", label: "Print using <code class=\"w3-codespan\">next()</code>", pattern: "^[^#\\n]*myit\\s*=\\s*iter\\s*\\([\\s\\S]*^[^#\\n]*print\\s*\\(\\s*next\\s*\\(\\s*myit\\s*\\)\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*next\\s*\\(\\s*myit", lineFlags: "" }
      ],
      commonMistakes: [
        { pattern: "^[^#\\n]*myit\\.next\\s*\\(\\)", flags: "m", msg: "Use <code class='w3-codespan'>next(myit)</code>, not <code class='w3-codespan'>myit.next()</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
