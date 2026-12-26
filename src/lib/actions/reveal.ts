export function reveal(node: HTMLElement, delay = 0) {
  node.style.opacity = '0';
  node.style.transform = 'translateY(28px)';
  node.style.transition = `opacity .7s ease ${delay}ms, transform .7s ease ${delay}ms`;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) {
      node.style.opacity = '1'; node.style.transform = 'none'; io.disconnect();
    }
  }, { threshold: 0.12 });
  io.observe(node);
  return { destroy: () => io.disconnect() };
}
