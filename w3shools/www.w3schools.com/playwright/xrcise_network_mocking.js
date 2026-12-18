qobjects = [
  {
    question: "Which method catches requests to a URL, so the test can answer them itself?",
    options: ["page.route()","page.goto()","page.waitForRequest()","route.fetch()"],
    correct: 0
  },
  {
    fillintheblanks: "exercise_network_mocking1.htm"
  },
  {
    draganddroptext: "<code>await page.route('**/api/products.php', route =&gt; route.___());</code>",
    draganddropquestion: "Complete the code to make the request fail, as if the network was down.",
    options: ["abort","fulfill","fetch","goto"],
    correct: [0]
  },
  {
    question: "When should you call page.waitForResponse()?",
    options: ["Before the action that sends the request","After page.goto() has finished","Only inside page.route()","After the test is done"],
    correct: 0
  }
];
