// Choix du thème, partagé entre les pages (même réglage que les saisines)
(() => {
  const sel = document.getElementById("theme");
  const appliquer = nom => {
    if (![...sel.options].some(o => o.value === nom)) nom = "sable";
    document.body.dataset.theme = sel.value = nom;
  };
  let nom; try { nom = localStorage.getItem("arpd-theme"); } catch (e) {}
  appliquer(nom);
  sel.onchange = () => { appliquer(sel.value); try { localStorage.setItem("arpd-theme", sel.value); } catch (e) {} };
  window.addEventListener("storage", e => { if (e.key === "arpd-theme") appliquer(e.newValue); });
})();
