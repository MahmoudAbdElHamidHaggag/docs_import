qobjects = [
  {
    draganddroptext: "<code><code>___</code><br>class Example {<br>&nbsp;&nbsp;// Class implementation<br>}</code>",
    draganddropquestion: "Drag and drop the correct syntax for applying a class decorator in TypeScript.",
    options: ["<code>decorator@sealed</code>", "<code>@sealed</code>", "<code>sealed@</code>"],
    correct: [1]
  },
  {
    fillintheblanks: "exercise_decorators1.htm"
  },
  {
    question: "What is the primary purpose of decorators in TypeScript?",
    options: [
      "To add metadata or modify the behavior of a class, method, property, or parameter",
      "To create new types from existing ones",
      "To optimize code at runtime",
      "To handle asynchronous operations"
    ],
    correct: 0
  },
  {
    draganddroptext: "<code>function log(target: any, key: string, descriptor: PropertyDescriptor) {<br>&nbsp;&nbsp;const original = descriptor.value;<br>&nbsp;&nbsp;descriptor.value = function(...args: any[]) {<br>&nbsp;&nbsp;&nbsp;&nbsp;console.log(`Calling ${key} with`, args);<br>&nbsp;&nbsp;&nbsp;&nbsp;return <code>___</code>;<br>&nbsp;&nbsp;};<br>&nbsp;&nbsp;return descriptor;<br>}</code>",
    draganddropquestion: "Drag and drop the correct code to call the original method in a method decorator.",
    options: ["<code>original(args)</code>", "<code>this[key](...args)</code>", "<code>original.apply(this, args)</code>", "<code>original.call(args)</code>"],
    correct: [2]
  }
];
