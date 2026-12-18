function displayInternalFeatures() {
  function addTryitSpaces(subject,spacesurl) {
    let spacesButt = document.createElement("a");
    spacesButt.innerHTML="Get your own " + subject + " Server"
    if (subject == "TypeScript") {
      if (innerWidth < 500) {
        spacesButt.innerHTML="Get your own TS Server";
      }
    }
    spacesButt.classList.add("ws-black", "ws-hover-black", "spaces-tryit", "ga-featured");
    spacesButt.href=spacesurl;
    spacesButt.setAttribute("title", "W3Schools Spaces");
    spacesButt.setAttribute("target", "_blank");

    var tryits = document.getElementsByClassName("w3-example");
    for (var i = 0; i < tryits.length; i++) {
      if (tryits[i].firstElementChild.nodeName == "H3") {
        tryits[i].firstElementChild.appendChild(spacesButt.cloneNode(true));
        break;
      }
    }
  }

  var upshowcase120 = document.getElementById("upperfeatureshowcase120");
  var upshowcase160 = document.getElementById("upperfeatureshowcase160");
  var upshowcase300 = document.getElementById("upperfeatureshowcase300");
  var upshowcase3001 = document.getElementById("upperfeatureshowcase3001");
  var upshowcaselink = document.getElementById("upperfeatureshowcaselink");

  switch (subjectFolder) {
    case "accessibility":
      break;
    case "angular":
      addTryitSpaces("Angular","/angular/angular_server.asp");
      break;
    case "bash":
      break;
    case "bootstrap":
      break;
    case "bootstrap4":
      break;
    case "bootstrap5":
      break;
    case "c":
      break;
    case "cpp":
      break;
    case "cs":
      addTryitSpaces("C#","/cs/cs_server.php");
      break;
    case "css":
      break;
    case "cssref":
      break;
    case "cybersecurity":
      break;
    case "datascience":
      break;
    case "django":
      addTryitSpaces("Django","/django/django_server.php");
      break;
    case "dsa":
      break;
    case "excel":
      break;
    case "git":
      break;
    case "go":
      break;
    case "html":
      break;
    case "java":
      addTryitSpaces("Java","/java/java_server.asp");
      break;
    case "jquery":
      break;
    case "js":
      break;
    case "jsref":
      break;
    case "kotlin":
      break;
    case "mongodb":
      break;
    case "mysql":
      addTryitSpaces("SQL","/sql/sql_server.asp");
      break;
    case "nodejs":
      addTryitSpaces("Node.js","/nodejs/nodejs_server.asp");
      break;
    case "numpy":
      addTryitSpaces("Python","/python/python_server.asp");
      break;
    case "pandas":
      addTryitSpaces("Python","/python/python_server.asp");
      break;
    case "php":
      addTryitSpaces("PHP","/php/php_server.asp");
      break;
    case "postgresql":
      break;
    case "react":
      addTryitSpaces("React.js","/react/react_server.asp");
      break;
    case "r":
      break;
    case "scipy":
      addTryitSpaces("Python","/python/python_server.asp");
      break;
    case "sql":
      addTryitSpaces("SQL","/sql/sql_server.asp");
      break;
    case "statistics":
      addTryitSpaces("Python","/python/python_server.asp");
      break;
    case "tags":
      break;
    case "typescript":
      addTryitSpaces("TypeScript","/spaces/");
      break;
    case "vue":
      addTryitSpaces("Vue","/vue/vue_server.php");
      break;
    case "xml":
      break;
    case "python":
      addTryitSpaces("Python","/python/python_server.asp");
      break;
  }

  var fullAccessLink = "https://campus.w3schools.com/products/w3schools-full-access-course";
  var catalogLink = "https://campus.w3schools.com/collections/course-catalog";
  var bwAds = [
    { name: "fullaccess_neon",   link: fullAccessLink, alt: "W3Schools Black Week: get everything, 85% off" },
    { name: "fullaccess_poster", link: fullAccessLink, alt: "W3Schools Black Week: get everything, 85% off" },
    { name: "shop_neon",         link: catalogLink,    alt: "W3Schools Black Week: 50% off everything" },
    { name: "shop_split",        link: catalogLink,    alt: "W3Schools Black Week: 50% off everything" }
  ];

  upshowcaselink.className = "ga-right";

  var pictureEl = document.getElementById('upperfeatureshowcase');
  if (pictureEl) {
    pictureEl.style.display = 'block';
  }

  var bwAd = bwAds[Math.floor(Math.random() * bwAds.length)];
  var bwImgStart = "/images/img_bw_" + bwAd.name + "_";
  upshowcase120.srcset = bwImgStart + "120.webp";
  upshowcase160.srcset = bwImgStart + "160.webp";
  upshowcase300.src = bwImgStart + "300.png";
  upshowcase3001.srcset = bwImgStart + "300.webp";
  upshowcase300.alt = bwAd.alt;
  upshowcaselink.href = bwAd.link;
  upshowcaselink.classList.add("ga-2026-bw-" + bwAd.name);
}
