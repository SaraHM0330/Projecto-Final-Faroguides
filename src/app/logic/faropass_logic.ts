// src/app/logic/faropass-logic.ts

export function initFaropassInteractions() {
  const stage        = document.getElementById('fp2');
  const openBtn      = document.getElementById('fp2Open');
  const closeBtn     = document.getElementById('fp2Close');
  const flow         = document.getElementById('fp2Flow');
  const pieces       = flow ? Array.from(flow.querySelectorAll('.fp2-piece')) : [];

  const readySection  = document.getElementById('readyToStar');
  const pickerSection = document.getElementById('fpPicker');
  const pickerCards   = pickerSection ? Array.from(pickerSection.querySelectorAll('.fp-picker__card')) : [];
  const pickerForm    = document.getElementById('fpPickerForm');
  const summaryBtn    = document.getElementById('fpPickerSummary');
  const summaryOutput = document.getElementById('fpPickerOutput');

  /* ---------- Abrir / cerrar FaroPass ---------- */
  function openFaroPass() {
    if (!stage || !flow) return;

    stage.classList.add('fp2--open');
    flow.style.display = 'block';
    flow.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');

    pieces.forEach(p => p.classList.add('fp2--visible'));

    if (readySection)  readySection.classList.add('readytostar--visible');
    if (pickerSection) pickerSection.classList.add('fp-picker--visible');

    const rect = flow.getBoundingClientRect();
    const offsetTop = window.scrollY + rect.top - 100;
    window.scrollTo({ top: offsetTop, behavior: 'smooth' });
  }

  function closeFaroPass() {
    if (!stage || !flow) return;

    stage.classList.remove('fp2--open');
    flow.style.display = 'none';
    flow.setAttribute('aria-hidden', 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');

    if (readySection)  readySection.classList.remove('readytostar--visible');
    if (pickerSection) pickerSection.classList.remove('fp-picker--visible');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (openBtn)  openBtn.addEventListener('click', openFaroPass);
  if (closeBtn) closeBtn.addEventListener('click', closeFaroPass);

  /* ---------- Lógica de contadores de locations ---------- */
  function updateCardCount(card: Element, delta: number) {
    const countSpan = card.querySelector('.fp-picker__count') as HTMLElement | null;
    const badgeSpan = card.querySelector('.fp-picker__badge') as HTMLElement | null;
    if (!countSpan || !badgeSpan) return;

    let value = parseInt(countSpan.textContent || '0', 10);
    if (isNaN(value)) value = 0;

    value += delta;
    if (value < 0) value = 0;

    countSpan.textContent = String(value);
    badgeSpan.textContent = String(value);
  }

  pickerCards.forEach(card => {
    const minusBtn = card.querySelector('.fp-picker__btn--minus') as HTMLButtonElement | null;
    const plusBtn  = card.querySelector('.fp-picker__btn--plus') as HTMLButtonElement | null;

    if (minusBtn) {
      minusBtn.addEventListener('click', () => updateCardCount(card, -1));
    }
    if (plusBtn) {
      plusBtn.addEventListener('click', () => updateCardCount(card, +1));
    }
  });

  /* ---------- Resumen (Apply + botón grande) ---------- */
  function buildSummary() {
    const parts: string[] = [];

    pickerCards.forEach(card => {
      const countSpan = card.querySelector('.fp-picker__count') as HTMLElement | null;
      const n = countSpan ? parseInt(countSpan.textContent || '0', 10) : 0;
      if (!n || isNaN(n)) return;

      const name = card.getAttribute('data-location') || 'Location';
      parts.push(`${n} × ${name}`);
    });

    if (!summaryOutput) return;

    if (parts.length === 0) {
      summaryOutput.textContent = 'You have not selected any locations yet.';
    } else {
      summaryOutput.textContent = 'You selected: ' + parts.join(' · ');
    }
  }

  if (pickerForm) {
    pickerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      buildSummary();
    });
  }

  if (summaryBtn) {
    summaryBtn.addEventListener('click', () => {
      buildSummary();
    });
  }
}

