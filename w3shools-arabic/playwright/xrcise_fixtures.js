qobjects = [
  {
    question: "How does a test ask for a fixture?",
    options: ["By calling fixture('page')","By writing its name in the first argument of the test function","By importing it from the config file","By adding it to a beforeEach hook"],
    correct: 1
  },
  {
    fillintheblanks: "exercise_fixtures1.htm"
  },
  {
    draganddroptext: "<code>username: ['student', { ___: true }],</code><br><br><code>test.___({ username: 'teacher' });</code>",
    draganddropquestion: "Make username an option fixture, and change its value for a group of tests.",
    options: ["option","auto","use","extend"],
    correct: [0,2]
  },
  {
    question: "What does auto: true do for a fixture?",
    options: ["Runs it for every test, even if no test asks for it","Sets it up once per worker process","Lets test.use() change its value","Skips the cleanup code after use()"],
    correct: 0
  }
];
