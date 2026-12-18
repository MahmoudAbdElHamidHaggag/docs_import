qobjects = [
  {
    question: "Which API does the page fixture of pytest-playwright use?",
    options: ["The sync API","The async API","Both at the same time","The JavaScript API"],
    correct: 0
  },
  {
    fillintheblanks: "exercise_python_sync_async1.htm"
  },
  {
    draganddroptext: "<code>async def main():<br>&nbsp;&nbsp;&nbsp;&nbsp;async with async_playwright() as p:<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;browser = ___ p.chromium.launch()<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;await browser.close()<br><br>asyncio.___(main())</code>",
    draganddropquestion: "Complete the async script.",
    options: ["await","async","run","start"],
    correct: [0,2]
  },
  {
    question: "In the async API, which call does not need await in front of it?",
    options: ["page.goto(...)","page.get_by_role(...)","locator.click()","browser.close()"],
    correct: 1
  }
];
