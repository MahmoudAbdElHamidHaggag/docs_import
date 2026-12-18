window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "distinct",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select the <code class='w3-codespan'>Country</code> column from the <code class='w3-codespan'>Customers</code> table</li>" +
        "<li style='margin-top:8px'>Return each country only once, with <code class='w3-codespan'>DISTINCT</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>21 rows</strong> and <strong>1 column</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT DISTINCT Country\n" +
        "FROM Customers;\n",
      expectedSql: "SELECT DISTINCT Country FROM Customers;",
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectDistinct",
          label: "Use <strong>SELECT DISTINCT</strong> on the <strong>Country</strong> column",
          pattern: "^[^-\\n]*\\bselect\\s+distinct\\s*\\(?\\s*(\\w+\\.)?[\\[\"]?country[\\]\"]?\\b",
          flags: "im",
          linePattern: "\\bselect\\s+distinct\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "fromCustomers",
          label: "Read it <strong>FROM Customers</strong>",
          pattern: "^[^-\\n]*\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?customers\\b",
          flags: "im",
          linePattern: "\\bfrom\\s+([\\[\"]?dbo[\\]\"]?\\.)?[\\[\"]?customers\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
