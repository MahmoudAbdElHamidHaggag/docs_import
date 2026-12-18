qobjects = [
  {
    question: "What happens to a WeakMap entry when its key object has no other references in the program?",
    options: [
      "It stays in the WeakMap forever",
      "It can be garbage collected and removed from the WeakMap",
      "The WeakMap throws an error",
      "The value of the entry becomes <code>null</code>"
    ],
    correct: 1
  },
  {
    question: "What is the value of <code class='w3-codespan'>count</code>?<br><code class='codeblock'>const visits = new WeakMap();<br>const paul = {name:\"Paul\"};<br><br>visits.set(paul, 1);<br>visits.set(paul, visits.get(paul) + 1);<br>let count = visits.get(paul);</code>",
    options: [
      "<code>undefined</code>",
      "<code>1</code>",
      "<code>2</code>"
    ],
    correct: 2
  },
  {
    fillintheblanks: "exercise_js_maps_weak1.htm"
  }
]
