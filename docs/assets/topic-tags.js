(() => {
  const bar = document.getElementById('tag-filter');
  const cards = [...document.querySelectorAll('.report .topic-card[data-topic-id]')];
  if (!bar || !cards.length) return;
  const archive = JSON.parse(bar.dataset.archive || 'null') || {};
  const entries = new Map();
  const keyOf = tag => tag.toLowerCase().replaceAll(' ', '');
  const controls = [];
  function makeButton(tag, name, child) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = name;
    button.className = child ? 'topic-tag' : 'tag-option';
    button.addEventListener('click', event => {
      event.preventDefault();
      const url = new URL(location.href);
      if (tag && url.searchParams.get('tag') !== tag) url.searchParams.set('tag', tag);
      else url.searchParams.delete('tag');
      if (url.href !== location.href) history.pushState(null, '', url);
      update();
      if (child) bar.scrollIntoView({ block: 'nearest' });
    });
    controls.push({ button, tag });
    return button;
  }

  for (const card of cards) {
    const tags = card.dataset.tags?.split('|').filter(Boolean) || archive[card.dataset.topicId] || [];
    const title = card.querySelector('summary .topic-title');
    if (!title || !tags.length) continue;
    const group = document.createElement('span');
    group.className = 'topic-tags';
    for (const tag of tags) {
      const key = keyOf(tag);
      if (!entries.has(key)) entries.set(key, { tag, cards: new Set() });
      const entry = entries.get(key);
      if (entry.cards.has(card)) continue;
      entry.cards.add(card);
      group.append(makeButton(entry.tag, '#' + entry.tag, true));
    }
    const label = document.createElement('span');
    label.className = 'topic-label';
    title.replaceWith(label);
    label.append(title, group);
  }
  if (!entries.size) return;
  bar.hidden = false;
  const options = bar.querySelector('.tag-options');
  const status = bar.querySelector('[role="status"]');
  options.append(makeButton('', '全部 ' + cards.length));
  const sorted = [...entries.values()].sort((a, b) => b.cards.size - a.cards.size);
  for (const entry of sorted) {
    entry.button = makeButton(entry.tag, entry.tag + ' ' + entry.cards.size);
    options.append(entry.button);
  }

  const more = bar.querySelector('.tag-more');
  options.append(more);
  let expanded = false;
  function update() {
    const selected = entries.get(keyOf(new URL(location.href).searchParams.get('tag') || ''));
    for (const card of cards) card.hidden = Boolean(selected && !selected.cards.has(card));
    for (const { button, tag } of controls) {
      button.setAttribute('aria-pressed', String(tag === (selected?.tag || '')));
    }
    sorted.forEach((entry, index) => {
      entry.button.hidden = !expanded && index >= 5 && entry !== selected;
    });
    more.hidden = sorted.length <= 5;
    more.setAttribute('aria-expanded', String(expanded));
    more.textContent = expanded ? '收起' : '更多标签';
    status.textContent = selected ? selected.tag + ' · ' + selected.cards.size + ' 篇' : '共 ' + cards.length + ' 篇';
  }
  more.addEventListener('click', () => { expanded = !expanded; update(); });
  window.addEventListener('popstate', update);
  update();
})();
