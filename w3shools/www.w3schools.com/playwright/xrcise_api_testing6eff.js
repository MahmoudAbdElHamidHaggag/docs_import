qobjects = [
  {
    question: "Which fixture gives a test an API client, without opening a browser page?",
    options: ["page","request","api","browser"],
    correct: 1
  },
  {
    fillintheblanks: "exercise_api_testing1.htm"
  },
  {
    question: "What does expect(response).toBeOK() check?",
    options: ["That the status is in the 200 to 299 range","That the status is exactly 200","That the body is valid JSON","That the request took less than 5 seconds"],
    correct: 0
  },
  {
    draganddroptext: "<code>const response = await request.___('api/products.php', {<br>&nbsp;&nbsp;___: { name: 'Headphones', price: 59 },<br>});</code>",
    draganddropquestion: "Complete the code to send a new product as JSON.",
    options: ["post","get","data","params"],
    correct: [0,2]
  }
];
