// 100% FUNCIONAL + SIN ERRORES TYPESCRIPT
export function initDestinosSlider(): void {
  const sliders = document.querySelectorAll<HTMLElement>('[data-locationpro-slider]');
  if (!sliders.length) return;

  sliders.forEach(slider => {
    const track = slider.querySelector<HTMLElement>('.locationpro-slider-track')!;
    const slides = Array.from(track.querySelectorAll<HTMLElement>('.locationpro-slide'));
    const prevBtn = slider.querySelector<HTMLButtonElement>('[data-locationpro-prev]')!;
    const nextBtn = slider.querySelector<HTMLButtonElement>('[data-locationpro-next]')!;
    const windowEl = slider.querySelector<HTMLElement>('.locationpro-slider-window')!;

    const trackStyles = getComputedStyle(track);
    const gap = parseFloat(trackStyles.columnGap || trackStyles.gap || '0') || 0;

    let index = 0;
    let maxIndex = 0;

    function computeMaxIndex(): void {
      const windowWidth = windowEl.getBoundingClientRect().width;
      const slideWidth = slides[0].getBoundingClientRect().width + gap;
      const visible = Math.max(1, Math.floor(windowWidth / slideWidth));
      maxIndex = Math.max(0, slides.length - visible);
    }

    function update(): void {
      computeMaxIndex();
      if (index > maxIndex) index = maxIndex;

      const slideWidth = slides[0].getBoundingClientRect().width + gap;
      const offset = -(slideWidth * index);

      track.style.transform = `translateX(${offset}px)`;

      const disablePrev = index <= 0;
      const disableNext = index >= maxIndex;

      prevBtn.disabled = disablePrev;
      nextBtn.disabled = disableNext;

      prevBtn.classList.toggle('locationpro-slider-arrow--disabled', disablePrev);
      nextBtn.classList.toggle('locationpro-slider-arrow--disabled', disableNext);
    }

    prevBtn.addEventListener("click", () => {
      if (index <= 0) return;
      index--;
      update();
    });

    nextBtn.addEventListener("click", () => {
      if (index >= maxIndex) return;
      index++;
      update();
    });

    window.addEventListener("resize", update);

    // iniciar slider
    update();
  });
}

