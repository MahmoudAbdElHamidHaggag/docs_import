
(function () {
  var patchContactLinks = function() {
    try {
      // update contact links
      var links = document.querySelectorAll("a[href='#academy-contact-url']");
  
      if (links.length > 0) {
        var linkPacked = 'aHR0cHM6Ly85M2QwOGE5NC5zaWJmb3Jtcy5jb20vc2VydmUvTVVJRkFKRkIydzBFRUxIMnB6QzNVSElEME4yVnpTUVdmMGxzXzUxRmVBSzQ2T0lHWXZ1U1BTc1ljelo4X2ZNXzllWXVoWlJFMlp0XzNvUlhVNFJnOHFuYmxKdzFEUFhrYUF2WUJVS0x3STJvd3BGb2dPWGVfVm1tamZKeW9sUjZwT25ycWFVUWxfQWVzdTd4OXVDZXR2Y3E3STR0OU14eGFMRnFORXFGT1U0MDdNa1BoY19pUWhwRlV4ckFXZG9OWUJNY3VydFJpNUJmcHlBUg==';
        var linkUnpacked = atob(linkPacked);
  
        links.forEach(function(link) {
          link.href = linkUnpacked;
        });
      }
    } catch (error) {
      console.error(error);
    }
  };

  function run() {
    patchContactLinks();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
