window.CHALLENGE_DATA = {
  challenges: [
    {
      id: "join_self",
      intro:
        "Inside the editor, write one SQL statement that completes the following steps:" +
        "<ol style='margin:8px 0 0 18px;padding:0'>" +
        "<li style='margin-top:8px'>Select the two customer names as <code class='w3-codespan'>Customer1</code> and <code class='w3-codespan'>Customer2</code>, and the <code class='w3-codespan'>City</code></li>" +
        "<li style='margin-top:8px'>Join the <code class='w3-codespan'>Customers</code> table with itself on the same <code class='w3-codespan'>City</code>, keeping only pairs of different customers</li>" +
        "<li style='margin-top:8px'>Only keep customers from <code class='w3-codespan'>'Spain'</code></li>" +
        "</ol>" +
        "<p style='margin-top:8px'>The result should show <strong>6 rows</strong> and <strong>3 columns</strong>.</p>",
      starter:
        "-- Write your SQL statement below\n" +
        "\n",
      solution:
        "-- Write your SQL statement below\n" +
        "SELECT A.CustomerName AS Customer1, B.CustomerName AS Customer2, A.City\n" +
        "FROM Customers A, Customers B\n" +
        "WHERE A.CustomerID <> B.CustomerID\n" +
        "AND A.City = B.City\n" +
        "AND A.Country = 'Spain';\n",
      expectedSql: "SELECT A.CustomerName AS Customer1, B.CustomerName AS Customer2, A.City FROM Customers A, Customers B WHERE A.CustomerID <> B.CustomerID AND A.City = B.City AND A.Country = 'Spain';",
      strictNames: true,
      requirements: [
        {
          type: "regex",
          noInline: true,
          id: "selectCols",
          label: "Select <strong>Customer1</strong>, <strong>Customer2</strong> and <strong>City</strong>",
          pattern: "^[^-#\\n]*\\bselect\\b(?=[\\s\\S]*?\\bcustomer1\\b)(?=[\\s\\S]*?\\bcustomer2\\b)(?=[\\s\\S]*?\\bcity\\b)",
          flags: "im",
          linePattern: "\\b(customer1|customer2)\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "selfJoin",
          label: "Join <strong>Customers</strong> with itself on <strong>City</strong>, for different customers",
          pattern: "^[^-#\\n]*\\bfrom\\b[\\s\\S]*?(\\bjoin\\b|,)(?=[\\s\\S]*?(\\bcity\\b[\\s\\S]*?=[\\s\\S]*?\\bcity\\b|\\busing\\s*\\(\\s*[`\"]?city\\b))(?=[\\s\\S]*?(<>|!=|<|>|\\bnot\\b))",
          flags: "im",
          linePattern: "\\bcity\\b[\\s\\S]*?=|<>|!=|\\bjoin\\b",
          lineFlags: "i"
        },
        {
          type: "regex",
          noInline: true,
          id: "spain",
          label: "Only <strong>Spain</strong>",
          pattern: "^[^-#\\n]*(\\bcountry\\b[\\s\\S]*?\\bspain\\b|\\bspain\\b[\\s\\S]*?\\bcountry\\b)",
          flags: "im",
          linePattern: "\\b(country|spain)\\b",
          lineFlags: "i"
        }
      ],
      commonMistakes: [
        { pattern: "^\\s*--.*\\b(select|from|where)\\b", flags: "im", msg: "Your statement looks <strong>commented out</strong>. Remove the <code class='w3-codespan'>--</code> at the start of the line." }
      ]
    }
  ]
};
