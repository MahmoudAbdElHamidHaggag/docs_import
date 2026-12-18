function charsetTryit2(tryitCol, charCol) {
    var trs, l, ll, a, dec1, dec2, alink;
    var tables = document.getElementsByClassName("charset-tryit");
    for (i = 0; i < tables.length; i++) {
        trs = tables[i].getElementsByTagName("tr");
        ll = trs.length;
        for (ii = 0; ii < ll; ii++) {
            if (trs[ii].getElementsByTagName("td").length > 0) {
                if (charCol != -1) {
                    a = trs[ii].getElementsByTagName("td")[charCol].textContent;
                    dec1 = a.charCodeAt(0);
                    dec2 = a.charCodeAt(1);
                }
                alink = '<a target="_blank" class="w3-btn btnsmall" href="tryit.asp?dec1=';
                if (dec1 && dec1 != "" && dec1 != "&nbsp;") {
                    alink += dec1;
                }
                if (dec2 && dec2 != "" && dec2 != "&nbsp;") {
                    alink += "&dec2=" + dec2;
                }
                alink += '">Try it</a>'; 
                trs[ii].getElementsByTagName("td")[tryitCol].innerHTML = trs[ii].getElementsByTagName("td")[tryitCol].innerHTML + alink;
            }
        }
    }
}
