// Native scrolling works before JS. Advertise it only where the content overflows.
const updates = new WeakMap<Element, () => void>();
const observer = new ResizeObserver((entries) => {
  for (const { target } of entries) updates.get(target)?.();
});

export function observeEvidence(region: HTMLElement) {
  if (updates.has(region)) return;
  const hint = document.createElement("p");
  hint.className = "evidence-overflow-hint";
  hint.textContent = region.classList.contains("diagram-region") ? "Scroll sideways to read the diagram." : "Scroll sideways to see all columns.";
  const update = () => {
    const overflow = region.scrollWidth > region.clientWidth + 1;
    hint.hidden = !overflow;
    if (overflow) region.tabIndex = 0;
    else region.removeAttribute("tabindex");
  };
  region.after(hint);
  update();
  updates.set(region, update);
  observer.observe(region);
  if (region.firstElementChild) {
    updates.set(region.firstElementChild, update);
    observer.observe(region.firstElementChild);
  }
}
