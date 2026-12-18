window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "while_combined",
      intro:
        "Inside the editor, complete the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Create a variable <code class='w3-codespan'>i</code> with the value <strong>0</strong></li>" +
        "<li style='margin-top:8px'>Write a <code class='w3-codespan'>while</code> loop that runs as long as <code class='w3-codespan'>i</code> is less than <strong>6</strong></li>" +
        "<li style='margin-top:8px'>Inside the loop: increment <code class='w3-codespan'>i</code> by 1</li>" +
        "<li style='margin-top:8px'>If <code class='w3-codespan'>i</code> equals <strong>3</strong>, use <code class='w3-codespan'>continue</code> to skip that iteration</li>" +
        "<li style='margin-top:8px'>Print <code class='w3-codespan'>i</code></li>" +
        "</ol>",
      starter:
        "# Create the i variable\n" +
        "\n" +
        "# While loop: print 1-6, skip 3 with continue\n" +
        "\n" +
        "\n" +
        "\n" +
        "\n",
      solution:
        "# Create the i variable\n" +
        "i = 0\n" +
        "\n" +
        "# While loop: print 1-6, skip 3 with continue\n" +
        "while i < 6:\n" +
        "  i += 1\n" +
        "  if i == 3:\n" +
        "    continue\n" +
        "  print(i)\n",
      requirements: [
        { type: "regex", id: "hasI", label: "Create variable <code class=\"w3-codespan\">i</code> = <strong>0</strong>", pattern: "^[^#\\n]*i\\s*=\\s*0\\b", flags: "m", linePattern: "^i\\s*=\\s*0\\b", lineFlags: "" },
        { type: "regex", id: "hasWhile", label: "Write <code class=\"w3-codespan\">while i < 6</code>", pattern: "^[^#\\n]*i\\s*=\\s*0[\\s\\S]*^[^#\\n]*while\\s+i\\s*<\\s*6\\s*:", flags: "m", linePattern: "while\\s+i\\s*<\\s*6\\s*:", lineFlags: "" },
        { type: "regex", id: "hasIncrement", label: "Increment <code class=\"w3-codespan\">i</code> with <code class=\"w3-codespan\">i += 1</code>", pattern: "^[^#\\n]*while\\s+i\\s*<\\s*6\\s*:[\\s\\S]*?i\\s*\\+=\\s*1", flags: "m", linePattern: "i\\s*\\+=\\s*1", lineFlags: "" },
        { type: "regex", id: "hasContinue", label: "Use <code class=\"w3-codespan\">continue</code> to skip when i == 3", pattern: "^[^#\\n]*while\\s+i\\s*<\\s*6\\s*:[\\s\\S]*?i\\s*\\+=\\s*1[\\s\\S]*?^[^#\\n]*if\\s+i\\s*==\\s*3\\s*:[\\s\\S]*?^[^#\\n]*continue", flags: "m", linePattern: "if\\s+i\\s*==\\s*3\\s*:|continue", lineFlags: "" },
        { type: "regex", id: "hasPrint", label: "Print <code class=\"w3-codespan\">i</code> inside the loop", pattern: "^[^#\\n]*if\\s+i\\s*==\\s*3\\s*:[\\s\\S]*?^[^#\\n]*continue[\\s\\S]*?^[^#\\n]*print\\s*\\(\\s*i\\s*\\)", flags: "m", linePattern: "print\\s*\\(\\s*i\\s*\\)", lineFlags: "" }
      ],
      commonMistakes: [
{ pattern: "^[^#\\n]*while\\s+i\\s*<=\\s*5\\s*:", flags: "m", msg: "The tutorial uses <code class='w3-codespan'>while i < 6</code>. Both <code class='w3-codespan'>i < 6</code> and <code class='w3-codespan'>i <= 5</code> work, but this challenge asks for <code class='w3-codespan'>i < 6</code>." },
        { pattern: "^\\s*#\\s*(print|import|\\w+\\s*=)", flags: "m", msg: "It looks like your code is <strong>commented out</strong>. Remove the <code class='w3-codespan'>#</code> at the start of the line." }
      ]
    }
  ]
};
