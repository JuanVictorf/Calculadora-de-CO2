(() => {
  const $ = (sel) => document.querySelector(sel);

  const form = $("#calcForm");
  const distanceKm = $("#distanceKm");
  const transport = $("#transport");
  const passengers = $("#passengers");

  const spinner = $("#spinner");
  const status = $("#status");

  const totalKg = $("#totalKg");
  const perPersonKg = $("#perPersonKg");
  const factorUsed = $("#factorUsed");

  const errorBox = $("#errorBox");
  const errorText = $("#errorText");
  const btnReset = $("#btnReset");

  const setBusy = (busy, message = "") => {
    if (busy) spinner.classList.add("is-on");
    else spinner.classList.remove("is-on");

    status.textContent = message;
  };

  const showError = (msg) => {
    errorText.textContent = msg;
    errorBox.hidden = false;
  };

  const clearError = () => {
    errorText.textContent = "";
    errorBox.hidden = true;
  };

  const fmtKg = (kg) => {
    const value = Number.isFinite(kg) ? kg : 0;
    return `${value.toFixed(2)} kg CO₂`;
  };

  const getFactorGPerKm = () => {
    const opt = transport.selectedOptions?.[0];
    if (!opt) return NaN;
    const factor = Number(opt.dataset.factor);
    return factor;
  };

  const resetOutputs = () => {
    totalKg.textContent = "—";
    perPersonKg.textContent = "—";
    factorUsed.textContent = "—";
    status.textContent = "";
    clearError();
  };

  const validate = () => {
    const d = Number(distanceKm.value);
    const p = Number(passengers.value);
    const f = getFactorGPerKm();

    if (!Number.isFinite(d) || d <= 0) return "Informe uma distância válida (> 0).";
    if (!Number.isFinite(p) || p < 1 || !Number.isInteger(p)) return "Informe um número de pessoas válido (inteiro ≥ 1).";
    if (!Number.isFinite(f) || f <= 0) return "Selecione um transporte para usar o fator de emissão.";
    return "";
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearError();

    const err = validate();
    if (err) {
      setBusy(false);
      showError(err);
      return;
    }

    const d = Number(distanceKm.value);
    const p = Number(passengers.value);
    const f = getFactorGPerKm();

    setBusy(true, "Calculando…");

    // Pequena simulação de processamento para justificar o spinner.
    window.setTimeout(() => {
      const perPerson = (d * f) / 1000; // g -> kg
      const total = perPerson * p;

      totalKg.textContent = fmtKg(total);
      perPersonKg.textContent = fmtKg(perPerson);
      factorUsed.textContent = `${f.toFixed(0)} g CO₂/km (por pessoa)`;

      setBusy(false, "Pronto.");
    }, 600);
  });

  btnReset.addEventListener("click", () => {
    form.reset();
    passengers.value = "1";
    resetOutputs();
  });

  // Estado inicial
  resetOutputs();
})();
