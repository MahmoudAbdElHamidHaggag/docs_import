window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "not",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select <code class='w3-codespan'>SupplierName</code> and <code class='w3-codespan'>Country</code> from the <code class='w3-codespan'>Suppliers</code> table</li>" +
        "<li style='margin-top:8px'>Use <code class='w3-codespan'>NOT</code> to leave out the suppliers whose <code class='w3-codespan'>Country</code> is <code class='w3-codespan'>'USA'</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>25 rows</strong> and <strong>2 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT SupplierName, Country\n" +
        "FROM Suppliers\n" +
        "WHERE NOT Country = 'USA';\n",
      expectedSql: "SELECT SupplierName, Country FROM Suppliers WHERE NOT Country = 'USA';",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectFrom",
          label: "Select <strong>SupplierName</strong> and <strong>Country</strong> <strong>FROM Suppliers</strong>",
          pattern: "^[^-#\\n]*\\bselect\\b[\\s\\S]*?\\b(suppliername\\b[\\s\\S]*?\\bcountry|country\\b[\\s\\S]*?\\bsuppliername)\\b[\\s\\S]*?\\bfrom\\s+([`]?\\w+[`]?\\.)?[`]?suppliers[`]?\\b",
          flags: "im",
          linePattern: "\\b(suppliername|from)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "whereNot",
          label: "Exclude <strong>'USA'</strong> with <strong>NOT</strong>",
          pattern: "^[^-#\\n]*\\bwhere\\b(?=[\\s\\S]*\\bcountry\\b)[\\s\\S]*?(\\bnot\\b|!\\s*\\()[\\s\\S]*?\\busa\\b",
          flags: "im",
          linePattern: "\\b(where|not)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
