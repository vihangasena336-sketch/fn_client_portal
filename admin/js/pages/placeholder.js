export function renderPlaceholder(container, page) {
  container.innerHTML = `
    <div class="section-heading">
      <div><h2>${page.title}</h2><p>${page.description}</p></div>
    </div>
    <section class="section-intro" aria-label="${page.heading}">
      <span class="workspace-icon ${page.tone}">${page.icon}</span>
      <div><h2>${page.heading}</h2><p>${page.description}</p></div>
    </section>
    <section class="empty-state" aria-labelledby="empty-title">
      <span class="empty-state-mark">${page.icon}</span>
      <h2 id="empty-title">${page.emptyTitle}</h2>
      <p>${page.emptyText}</p>
      <a class="back-link" href="#dashboard">← Back to overview</a>
    </section>
  `;
}
