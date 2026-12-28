// Google Analytics wird erst nach Einwilligung geladen
(() => {
  const ID = "G-99E0T15N05";
  const KEY = "analytics-einwilligung";
  const lesen = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const merken = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  let geladen = false;

  function laden() {
    if (geladen) return;
    geladen = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", ID);
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(s);
  }

  function cookiesLoeschen() {
    const teile = location.hostname.split(".");
    document.cookie.split(";").map(c => c.split("=")[0].trim())
      .filter(n => n.startsWith("_ga"))
      .forEach(n => {
        const weg = n + "=; Max-Age=0; path=/";
        document.cookie = weg;
        document.cookie = weg + "; domain=." + teile.slice(-2).join(".");
      });
  }

  function banner() {
    if (document.getElementById("cookie-banner")) return;
    const b = document.createElement("div");
    b.id = "cookie-banner";
    b.style.cssText = "position:fixed;left:10px;right:10px;bottom:10px;max-width:700px;margin:auto;" +
      "background:#f8f8f8;border:2px solid #2d3e2b;border-radius:8px;padding:16px;z-index:100;text-align:center";
    b.innerHTML = '<p>Dürfen wir mit Google Analytics messen, wie unsere Website genutzt wird? ' +
      'Dabei werden Cookies gesetzt und Daten an Google übermittelt. ' +
      '<a href="Datenschutz.html">Datenschutz</a></p>';
    [["Ablehnen", "nein"], ["Akzeptieren", "ja"]].forEach(([text, wert]) => {
      const k = document.createElement("button");
      k.type = "button";
      k.textContent = text;
      k.style.cssText = "background:#2d3e2b;color:#fff;border:0;border-radius:5px;" +
        "padding:10px 0;width:130px;margin:10px 6px 0;cursor:pointer;font-size:1rem";
      k.onclick = () => {
        merken(wert);
        b.remove();
        if (wert === "ja") laden();
        else {
          cookiesLoeschen();
          if (geladen) location.reload();
        }
      };
      b.appendChild(k);
    });
    document.body.appendChild(b);
  }

  // Link im Footer, um die Entscheidung zu ändern
  const liste = document.querySelector("#footer ul");
  if (liste) {
    const li = document.createElement("li");
    li.innerHTML = '<a href="#">Cookie-Einstellungen</a>';
    li.onclick = e => { e.preventDefault(); banner(); };
    liste.appendChild(li);
  }

  if (lesen() === "ja") laden();
  else if (lesen() === null) banner();
})();
