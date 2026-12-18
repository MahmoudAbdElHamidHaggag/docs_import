qobjects = [
  {
    question: "Which method is used to create a TLS server in Node.js?",
    options: [
      "tls.createTLSServer()",
      "tls.createSecureServer()",
      "tls.createServer()",
      "tls.secureServer()"
    ],
    correct: 2
  },
  {
    draganddroptext: "The ___ event is emitted when a new connection is made to the TLS server.",
    draganddropquestion: "Drag and drop the correct event name.",
    options: ["newConnection", "secure", "connect", "connection"],
    correct: [3]
  },
  {
    question: "Which property is used to verify the server's certificate in a TLS client?",
    options: [
      "checkServerIdentity",
      "verifyServerCert",
      "validateCertificate",
      "checkCertificate"
    ],
    correct: 0
  }
];
