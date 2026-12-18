var oopDemoFont = 'font-family:\'Source Code Pro\',Menlo,Consolas,monospace;font-size:15px';
var oopDemoLock = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
var oopDemoOpen = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>';
var oopDemoArrow = '<svg aria-hidden="true" width="16" height="24" viewBox="0 0 16 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22V3"/><path d="m2 9 6-6 6 6"/></svg>';

function oopDemoC(text) {
  return '<code class="w3-codespan notranslate">' + text + '</code>';
}

function oopDemoColor(line) {
  var html = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  return html.replace(/(\/\/.*$)|("[^"]*")|\b(new|class|abstract)\b|(-?\b\d+\b)/g, function (match, comment, text, keyword) {
    var type = comment ? 'commentcolor' : text ? 'javastringcolor' : keyword ? 'javakeywordcolor' : 'javanumbercolor';
    return '<span class="' + type + '">' + match + '</span>';
  });
}

function oopDemoRow(code, state, tag, p) {
  var bar = state === 'on' ? '#04aa6d' : state === 'bad' ? '#f44336' : 'transparent';
  var fill = state === 'on' ? p.mark : state === 'bad' ? p.bad : 'transparent';
  var html = '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 8px;margin:4px 0;padding:4px 8px;border-left:4px solid ' + bar + ';background-color:' + fill + '">';
  html += '<span class="notranslate" style="' + oopDemoFont + '">' + oopDemoColor(code) + '</span>';
  if (tag) {
    html += '<span style="padding:0 8px;border:1px solid;border-radius:8px;font-size:14px">' + tag + '</span>';
  }
  return html + '</div>';
}

function oopDemoCard(head, rows, kind, p, bad) {
  var line = bad ? '#f44336' : p.ink;
  var html = '<div style="border:2px ' + (kind === 'object' ? 'solid' : 'dashed') + ' ' + line + ';border-radius:8px;overflow:hidden">';
  if (kind === 'object') {
    html += '<div style="padding:4px 12px;background-color:' + p.ink + ';color:#ffffff"><div class="notranslate" style="' + oopDemoFont + '">' + head[0] + '</div><div style="font-size:14px">' + head[1] + '</div></div>';
  } else {
    html += '<div class="notranslate" style="padding:4px 12px;border-bottom:2px dashed ' + line + ';' + oopDemoFont + '">' + oopDemoColor(head) + '</div>';
  }
  return html + '<div style="padding:4px 8px">' + rows + '</div></div>';
}

function oopDemoLabel(icon, text) {
  return '<div style="display:flex;align-items:center;gap:4px;margin:8px 0 4px;font-size:14px">' + icon + '<span class="notranslate">' + text + '</span></div>';
}

function oopDemoBubble(text) {
  return '<div class="notranslate" style="position:relative;min-width:48px;padding:8px 12px;border-radius:8px;background-color:#fff4a3;color:#000000;' + oopDemoFont + '">' + text + '<span style="position:absolute;bottom:100%;left:12px;border:8px solid transparent;border-bottom-color:#fff4a3"></span></div>';
}

function oopDemoError(text) {
  return '<div class="notranslate" style="padding:8px 12px;border-left:4px solid #f44336;background-color:#ffdddd;color:#000000;' + oopDemoFont + '">' + text + '</div>';
}

function oopDemoSlot(items, show, top) {
  var html = '<div style="display:grid;margin-top:' + top + 'px">';
  for (var i = 0; i < items.length; i++) {
    html += '<div style="grid-area:1/1;justify-self:start;align-self:start;visibility:' + (i === show ? 'visible' : 'hidden') + '">' + items[i] + '</div>';
  }
  return html + '</div>';
}

function oopDemoCol(html, extra) {
  return '<div style="flex:1 1 220px;min-width:0;max-width:260px' + (extra || '') + '">' + html + '</div>';
}

function oopDemoExtends() {
  return '<div style="display:flex;align-items:center;gap:8px;margin:4px 0 4px 24px">' + oopDemoArrow + '<span class="notranslate javakeywordcolor" style="' + oopDemoFont + '">extends</span></div>';
}

var oopDemoTabs = (function () {
  var c = oopDemoC;
  return [
    {
      key: 'encapsulation',
      name: 'Encapsulation',
      stage: 'Object',
      align: 'center',
      lines: ['Dog myDog = new Dog();', 'myDog.setAge(4);', 'myDog.setAge(-3);', 'System.out.println(myDog.getAge());', 'myDog.age = -3;  // Error'],
      steps: [
        { lines: [0], text: 'This is a ' + c('Dog') + ' object called ' + c('myDog') + '. Its ' + c('age') + ' is <strong>private</strong> (locked): only code inside the ' + c('Dog') + ' class can use it. The ' + c('setAge()') + ' and ' + c('getAge()') + ' methods are <strong>public</strong>: all code can use them.' },
        { lines: [1], text: 'Code outside the class calls the public ' + c('setAge()') + ' method. The method is inside the class, so it can change ' + c('age') + '. Now ' + c('age') + ' is ' + c('4') + '.' },
        { lines: [2], text: c('setAge()') + ' checks the value before it changes ' + c('age') + '. ' + c('-3') + ' is not a valid age, so ' + c('age') + ' is still ' + c('4') + '.' },
        { lines: [3], text: c('getAge()') + ' is also public. It reads the private ' + c('age') + ' and returns it, so you can print it.' },
        { lines: [4], text: 'Code outside the class cannot use ' + c('age') + ' directly, because it is private. Java gives an error. This is <strong>encapsulation</strong>: the data is locked inside the object, and only the object\'s own methods can change it.' }
      ],
      draw: function (s, p) {
        var rows = oopDemoLabel(oopDemoLock, 'private');
        rows += '<div style="padding:0 4px;border:2px solid ' + (s === 4 ? '#f44336' : p.ink) + ';border-radius:5px">' + oopDemoRow('age = ' + (s === 0 ? '3' : '4'), s === 1 || s === 3 ? 'on' : s === 2 || s === 4 ? 'bad' : '', '', p) + '</div>';
        rows += oopDemoLabel(oopDemoOpen, 'public');
        rows += oopDemoRow('setAge()', s === 1 || s === 2 ? 'on' : '', '', p);
        rows += oopDemoRow('getAge()', s === 3 ? 'on' : '', '', p);
        return oopDemoCol(oopDemoCard(['myDog', 'Dog object'], rows, 'object', p) + oopDemoSlot([oopDemoBubble('4'), oopDemoError('error: age has private access in Dog')], s === 3 ? 0 : s === 4 ? 1 : -1, 12), ';max-width:280px');
      }
    },
    {
      key: 'inheritance',
      name: 'Inheritance',
      stage: 'Classes and object',
      align: 'center',
      lines: ['Dog myDog = new Dog();', 'myDog.bark();', 'myDog.sleep();'],
      steps: [
        { lines: [0], text: c('Dog') + ' <strong>extends</strong> ' + c('Animal') + ': ' + c('Dog') + ' is the child class, and ' + c('Animal') + ' is the parent class. The ' + c('Dog') + ' class only has ' + c('bark()') + ', but the new ' + c('myDog') + ' object also gets ' + c('sleep()') + ' from ' + c('Animal') + '.' },
        { lines: [1], text: c('bark()') + ' comes from the ' + c('Dog') + ' class itself. It prints ' + c('Bow wow') + '.' },
        { lines: [2], text: 'The ' + c('Dog') + ' class has no ' + c('sleep()') + ' method, but ' + c('myDog') + ' can still sleep, because it <strong>inherited</strong> ' + c('sleep()') + ' from ' + c('Animal') + '. This is <strong>inheritance</strong>: write the code once in a parent class, and every child class can use it.' }
      ],
      draw: function (s, p) {
        var left = oopDemoCard('class Animal', oopDemoRow('sleep()', s === 2 ? 'on' : '', '', p), 'class', p) + oopDemoExtends() + oopDemoCard('class Dog', oopDemoRow('bark()', s === 1 ? 'on' : '', '', p), 'class', p);
        var right = oopDemoCard(['myDog', 'Dog object'], oopDemoRow('sleep()', s === 2 ? 'on' : '', 'from Animal', p) + oopDemoRow('bark()', s === 1 ? 'on' : '', 'from Dog', p), 'object', p) + oopDemoSlot([oopDemoBubble('Bow wow'), oopDemoBubble('Zzz')], s - 1, 12);
        return oopDemoCol(left) + oopDemoCol(right);
      }
    },
    {
      key: 'polymorphism',
      name: 'Polymorphism',
      stage: 'Objects',
      align: 'flex-start',
      lines: ['Animal myAnimal = new Animal();', 'Animal myPig = new Pig();', 'Animal myDog = new Dog();', 'myAnimal.animalSound();', 'myPig.animalSound();', 'myDog.animalSound();'],
      steps: [
        { lines: [0, 1, 2], text: c('Pig') + ' and ' + c('Dog') + ' both extend ' + c('Animal') + '. All three classes have a method with the same name, ' + c('animalSound()') + ', but each class has its own code inside it.' },
        { lines: [3], text: c('myAnimal') + ' is an ' + c('Animal') + ' object, so the ' + c('Animal') + ' version of ' + c('animalSound()') + ' runs.' },
        { lines: [4], text: 'The variable ' + c('myPig') + ' has the type ' + c('Animal') + ', but the object is a ' + c('Pig') + '. So the ' + c('Pig') + ' version of ' + c('animalSound()') + ' runs.' },
        { lines: [5], text: 'And for ' + c('myDog') + ', the ' + c('Dog') + ' version runs. The same method call gives three different results. This is <strong>polymorphism</strong>, which means "many forms".' }
      ],
      draw: function (s, p) {
        var objects = [['myAnimal', 'Animal object', 'The animal makes a sound'], ['myPig', 'Pig object', 'The pig says: wee wee'], ['myDog', 'Dog object', 'The dog says: bow wow']];
        var html = '';
        for (var i = 0; i < objects.length; i++) {
          html += '<div style="flex:1 1 150px;min-width:0;max-width:220px">' + oopDemoCard([objects[i][0], objects[i][1]], oopDemoRow('animalSound()', s === i + 1 ? 'on' : '', '', p), 'object', p) + oopDemoSlot([oopDemoBubble(objects[i][2])], s > i ? 0 : -1, 12) + '</div>';
        }
        return html;
      }
    },
    {
      key: 'abstraction',
      name: 'Abstraction',
      stage: 'Classes and object',
      align: 'stretch',
      lines: ['Pig myPig = new Pig();', 'myPig.animalSound();', 'myPig.sleep();', 'Animal myAnimal = new Animal();  // Error'],
      steps: [
        { lines: [0], text: c('Animal') + ' is an <strong>abstract</strong> class. Its ' + c('animalSound()') + ' method has no body (no code inside it). ' + c('Pig') + ' extends ' + c('Animal') + ' and gives ' + c('animalSound()') + ' a body, so you can create a ' + c('Pig') + ' object.' },
        { lines: [1], text: c('animalSound()') + ' runs the code from the ' + c('Pig') + ' class.' },
        { lines: [2], text: c('sleep()') + ' comes from ' + c('Animal') + '. You can use both methods without knowing the code inside them. This is <strong>abstraction</strong>: hide the details, and show only what is important.' },
        { lines: [3], text: 'You cannot create an object from an abstract class, because it is not complete: ' + c('animalSound()') + ' has no body. Java gives an error. An abstract class is only used as a parent for other classes.' }
      ],
      draw: function (s, p) {
        var left = oopDemoCard('abstract class Animal', oopDemoRow('animalSound();', s === 0 ? 'on' : '', 'no body', p) + oopDemoRow('sleep()', s === 2 ? 'on' : '', '', p), 'class', p, s === 3) + oopDemoExtends() + oopDemoCard('class Pig', oopDemoRow('animalSound()', s === 0 || s === 1 ? 'on' : '', '', p), 'class', p);
        var right = oopDemoSlot([oopDemoError('error: Animal is abstract; cannot be instantiated')], s === 3 ? 0 : -1, 0);
        right += '<div>' + oopDemoCard(['myPig', 'Pig object'], oopDemoRow('animalSound()', s === 1 ? 'on' : '', 'from Pig', p) + oopDemoRow('sleep()', s === 2 ? 'on' : '', 'from Animal', p), 'object', p) + oopDemoSlot([oopDemoBubble('The pig says: wee wee'), oopDemoBubble('Zzz')], s === 1 ? 0 : s === 2 ? 1 : -1, 12) + '</div>';
        return oopDemoCol(left) + oopDemoCol(right, ';display:flex;flex-direction:column;justify-content:space-between;gap:16px');
      }
    }
  ];
}());

var oopDemoAll = !document.getElementById('oopDemoCard').getAttribute('data-idea');
var oopDemoTab = 0;
var oopDemoStep = 0;

function oopDemoBuild() {
  var card = document.getElementById('oopDemoCard');
  var html = '';
  if (oopDemoAll) {
    html += '<div style="display:flex;align-items:center;overflow-x:auto;margin:-4px -4px 8px;padding:4px 4px 8px">';
    html += '<span role="group" aria-label="Choose an OOP idea" style="display:flex;flex:0 0 auto;gap:8px">';
    for (var t = 0; t < oopDemoTabs.length; t++) {
      html += '<button type="button" id="oopDemoTab' + t + '" onclick="oopDemoChoose(' + t + ')" style="padding:5px 17px;border-radius:5px;font-family:\'Source Sans Pro\',sans-serif;font-size:17px;white-space:nowrap">' + oopDemoTabs[t].name + '</button>';
    }
    html += '</span></div>';
  } else {
    for (var k = 0; k < oopDemoTabs.length; k++) {
      if (oopDemoTabs[k].key === card.getAttribute('data-idea')) {
        oopDemoTab = k;
      }
    }
  }
  html += '<p style="margin:0 0 4px;font-size:14px">Code</p>';
  html += '<pre class="notranslate w3-white w3-responsive" id="oopDemoCode" style="margin:0;padding:8px 0;border:1px solid #e6e6e6;border-radius:5px;' + oopDemoFont + '"></pre>';
  html += '<p id="oopDemoStageLabel" style="margin:16px 0 4px;font-size:14px"></p>';
  html += '<div id="oopDemoStage" class="w3-white" style="display:flex;flex-wrap:wrap;justify-content:center;gap:24px;padding:16px;border:1px solid #e6e6e6;border-radius:5px"></div>';
  html += '<div id="oopDemoBar" style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:16px 0">';
  html += '<span style="display:inline-flex">';
  html += '<button type="button" class="ws-btn" id="oopDemoNextButton" onclick="oopDemoNext()"><span style="display:inline-grid"><span id="oopDemoNextLabel" style="grid-area:1/1">Next step</span><span id="oopDemoRestartLabel" style="grid-area:1/1">Start over</span></span></button>';
  html += '<span id="oopDemoBackWrap" style="position:relative;display:inline-flex" onmouseenter="oopDemoBackHover(true)" onmouseleave="oopDemoBackHover(false)">';
  html += '<button type="button" id="oopDemoBackButton" onclick="oopDemoBack()" onfocus="oopDemoBackFocus(true)" onblur="oopDemoBackFocus(false)" onkeydown="oopDemoBackKey(event)" aria-label="Back" aria-describedby="oopDemoBackTip" style="display:inline-flex;padding:8px;border:none;background-color:transparent;color:inherit;cursor:pointer"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 14-4-4 4-4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/></svg></button>';
  html += '<span id="oopDemoBackTipBox" style="position:absolute;bottom:100%;left:50%;z-index:1;transform:translateX(-50%);padding-bottom:8px;visibility:hidden"><span id="oopDemoBackTip" role="tooltip" style="position:relative;display:block;padding:4px 8px;border-radius:5px;background-color:#282a35;color:#ffffff;font-size:14px;white-space:nowrap">Go back one step<span id="oopDemoBackTipArrow" style="position:absolute;top:100%;left:50%;margin-left:-5px;border:5px solid transparent;border-top-color:#282a35"></span></span></span>';
  html += '</span></span>';
  html += '<span id="oopDemoCounter" style="margin-left:auto;font-size:14px"></span>';
  html += '</div>';
  html += '<div id="oopDemoExplain" class="w3-white" style="margin:0 -16px -16px;padding:12px 16px;border-radius:0 0 4px 4px">';
  html += '<p style="margin:0 0 4px;font-size:14px">Explanation</p>';
  html += '<p id="oopDemoStatus" aria-live="polite" style="margin:0"></p>';
  html += '</div>';
  card.innerHTML = html;
}

function oopDemoDraw() {
  var tab = oopDemoTabs[oopDemoTab];
  var step = tab.steps[oopDemoStep];
  var dark = document.body.className.indexOf('darkpagetheme') !== -1;
  var p = { ink: dark ? '#38444d' : '#282a35', mark: dark ? '#38444d' : '#d9eee1', bad: dark ? '#38444d' : '#ffdddd' };
  var border = dark ? '#38444d' : '#e6e6e6';
  var card = document.getElementById('oopDemoCard');
  card.style.borderColor = border;
  card.style.backgroundColor = dark ? '#38444d' : '#ebedee';

  if (oopDemoAll) {
    for (var t = 0; t < oopDemoTabs.length; t++) {
      var button = document.getElementById('oopDemoTab' + t);
      var chosen = t === oopDemoTab;
      button.className = chosen ? 'ws-black' : 'w3-btn w3-white';
      button.style.border = chosen ? '1px solid transparent' : '1px solid currentColor';
      button.setAttribute('aria-pressed', chosen ? 'true' : 'false');
    }
  }

  var code = document.getElementById('oopDemoCode');
  code.style.borderColor = border;
  code.innerHTML = '';
  for (var i = 0; i < tab.lines.length; i++) {
    var current = step.lines.indexOf(i) !== -1;
    var row = document.createElement('span');
    row.style.display = 'block';
    row.style.padding = '0 12px 0 8px';
    row.style.borderLeft = '4px solid ' + (current ? '#04aa6d' : 'transparent');
    if (current) {
      row.style.backgroundColor = p.mark;
    }
    var number = document.createElement('span');
    number.style.display = 'inline-block';
    number.style.width = '2em';
    number.style.opacity = current ? '1' : '0.6';
    number.textContent = i + 1;
    row.appendChild(number);
    var text = document.createElement('span');
    text.innerHTML = oopDemoColor(tab.lines[i]);
    row.appendChild(text);
    code.appendChild(row);
  }

  document.getElementById('oopDemoStageLabel').textContent = tab.stage;
  var stage = document.getElementById('oopDemoStage');
  stage.style.borderColor = border;
  stage.style.alignItems = tab.align;
  stage.innerHTML = tab.draw(oopDemoStep, p);

  document.getElementById('oopDemoStatus').innerHTML = step.text;
  document.getElementById('oopDemoCounter').textContent = 'Step ' + (oopDemoStep + 1) + ' of ' + tab.steps.length;

  oopDemoBackLook();
  var last = oopDemoStep === tab.steps.length - 1;
  document.getElementById('oopDemoNextLabel').style.visibility = last ? 'hidden' : 'visible';
  document.getElementById('oopDemoRestartLabel').style.visibility = last ? 'visible' : 'hidden';
}

var oopDemoBackHovered = false;
var oopDemoBackFocused = false;
var oopDemoBackTipClosed = false;

function oopDemoBackLook() {
  var back = document.getElementById('oopDemoBackButton');
  var dark = document.body.className.indexOf('darkpagetheme') !== -1;
  var first = oopDemoStep === 0;
  document.getElementById('oopDemoBackWrap').style.display = first ? 'none' : 'inline-flex';
  if (first) {
    oopDemoBackHovered = false;
    oopDemoBackFocused = false;
  }
  back.style.color = oopDemoBackHovered ? (dark ? '#88c999' : '#059862') : 'inherit';

  var tipColor = dark ? 'rgb(13,23,33)' : '#282a35';
  document.getElementById('oopDemoBackTip').style.backgroundColor = tipColor;
  var box = document.getElementById('oopDemoBackTipBox');
  var arrow = document.getElementById('oopDemoBackTipArrow');
  var tipWidth = document.getElementById('oopDemoBackTip').offsetWidth + 8;
  var onRight = back.getBoundingClientRect().right + tipWidth <= document.documentElement.clientWidth - 16;
  box.style.top = onRight ? '50%' : '';
  box.style.bottom = onRight ? '' : '100%';
  box.style.left = onRight ? '100%' : '50%';
  box.style.transform = onRight ? 'translateY(-50%)' : 'translateX(-50%)';
  box.style.padding = onRight ? '0 0 0 8px' : '0 0 8px 0';
  arrow.style.top = onRight ? '50%' : '100%';
  arrow.style.left = onRight ? '' : '50%';
  arrow.style.right = onRight ? '100%' : '';
  arrow.style.margin = onRight ? '-5px 0 0 0' : '0 0 0 -5px';
  arrow.style.borderColor = 'transparent';
  if (onRight) {
    arrow.style.borderRightColor = tipColor;
  } else {
    arrow.style.borderTopColor = tipColor;
  }

  var open = (oopDemoBackHovered || oopDemoBackFocused) && !oopDemoBackTipClosed;
  box.style.visibility = open ? 'visible' : 'hidden';
}

function oopDemoBackHover(on) {
  oopDemoBackHovered = on;
  if (!on) {
    oopDemoBackTipClosed = false;
  }
  oopDemoBackLook();
}

function oopDemoBackFocus(on) {
  var keyboard = false;
  try {
    keyboard = document.getElementById('oopDemoBackButton').matches(':focus-visible');
  } catch (e) {
    keyboard = false;
  }
  oopDemoBackFocused = on && keyboard;
  if (!on) {
    oopDemoBackTipClosed = false;
  }
  oopDemoBackLook();
}

function oopDemoBackKey(event) {
  if (event.key === 'Escape' || event.keyCode === 27) {
    oopDemoBackTipClosed = true;
    oopDemoBackLook();
  }
}

function oopDemoChoose(tab) {
  oopDemoTab = tab;
  oopDemoStep = 0;
  oopDemoDraw();
}

function oopDemoNext() {
  oopDemoStep = oopDemoStep === oopDemoTabs[oopDemoTab].steps.length - 1 ? 0 : oopDemoStep + 1;
  oopDemoDraw();
}

function oopDemoBack() {
  if (oopDemoStep > 0) {
    var hadFocus = document.activeElement === document.getElementById('oopDemoBackButton');
    oopDemoStep--;
    oopDemoDraw();
    if (hadFocus && oopDemoStep === 0) {
      document.getElementById('oopDemoNextButton').focus();
    }
  }
}

oopDemoBuild();
oopDemoDraw();

if (window.MutationObserver) {
  new MutationObserver(oopDemoDraw).observe(document.body, { attributes: true, attributeFilter: ['class'] });
}
