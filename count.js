/* Vercel Web Analytics, without my own visits: open any page once with ?notrack=1 in each browser (?notrack=0 counts it again) */
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
window.va("beforeSend", function (event) {
  try { if (localStorage.getItem("va-disable")) return null; } catch (e) {}
  return event;
});
(function () {
  var choice = new URLSearchParams(location.search).get("notrack"), text;
  if (choice !== "1" && choice !== "0") return;
  try {
    if (choice === "1") localStorage.setItem("va-disable", "1"); else localStorage.removeItem("va-disable");
    text = choice === "1" ? "Your visits in this browser are not counted." : "Your visits in this browser are counted again.";
  } catch (e) { text = "This browser does not save the choice, so your visits are still counted."; }
  addEventListener("DOMContentLoaded", function () {
    var note = document.createElement("div");
    note.setAttribute("role", "status");
    note.textContent = text;
    note.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99;padding:12px 18px;border-radius:10px;background:#1429E1;color:#fff;font:500 15px/1.4 Inter,'Segoe UI',sans-serif;max-width:88vw;text-align:center";
    document.body.appendChild(note);
  });
})();
