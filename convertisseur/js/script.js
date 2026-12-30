document.addEventListener("DOMContentLoaded", () => {
  const units = {
    length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.34 },
    mass: { g: 1, kg: 1000, mg: 0.001, lb: 453.592 },
    temperature: { C: "Celsius (°C)", F: "Fahrenheit (°F)", K: "Kelvin (K)" },
    currency: { TND: 1, EUR: 3.38, USD: 3.10, GBP: 3.96 } // taux indicatifs vers TND
  };

  const categoryEl = document.getElementById("category");
  const valueEl = document.getElementById("value");
  const fromEl = document.getElementById("from-unit");
  const toEl = document.getElementById("to-unit");
  const swapBtn = document.getElementById("swap-btn");
  const resultEl = document.getElementById("result-text");
  const errorEl = document.getElementById("error-text");

  function populateUnits() {
    const cat = categoryEl.value;
    const keys = Object.keys(units[cat]);
    fromEl.innerHTML = "";
    toEl.innerHTML = "";
    keys.forEach((k) => {
      const label = cat === "temperature" ? units[cat][k] : k;
      fromEl.add(new Option(label, k));
      toEl.add(new Option(label, k));
    });
    if (keys.length > 1) toEl.selectedIndex = 1;
    convert();
  }

  function convert() {
    const raw = valueEl.value.trim();
    if (raw === "" || isNaN(Number(raw))) {
      errorEl.textContent = "Veuillez saisir une valeur numérique valide.";
      resultEl.textContent = "Résultat : —";
      return;
    }
    errorEl.textContent = "";
    const val = Number(raw);
    const cat = categoryEl.value;
    const from = fromEl.value;
    const to = toEl.value;
    let res = 0;

    if (cat === "temperature") {
      let celsius = val;
      if (from === "F") celsius = (val - 32) * (5 / 9);
      else if (from === "K") celsius = val - 273.15;

      if (to === "C") res = celsius;
      else if (to === "F") res = celsius * (9 / 5) + 32;
      else if (to === "K") res = celsius + 273.15;
    } else {
      const inBase = val * units[cat][from];
      res = inBase / units[cat][to];
    }

    const formatted = Number.isInteger(res) ? res : res.toFixed(4).replace(/\.?0+$/, "");
    resultEl.textContent = `${val} ${from} = ${formatted} ${to}`;
  }

  categoryEl.addEventListener("change", populateUnits);
  valueEl.addEventListener("input", convert);
  fromEl.addEventListener("change", convert);
  toEl.addEventListener("change", convert);
  swapBtn.addEventListener("click", () => {
    const tmp = fromEl.value;
    fromEl.value = toEl.value;
    toEl.value = tmp;
    convert();
  });

  populateUnits();
});
