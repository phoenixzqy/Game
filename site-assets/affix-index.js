(() => {
  const query = document.getElementById('affix-query');
  const families = [...document.querySelectorAll('.affix-family')];
  const normalize = (s) => s.normalize('NFKC').toLocaleLowerCase().trim();
  const searchable = families.map((node) => ({ node, text: normalize(node.textContent) }));
  function filter() {
    const words = normalize(query.value).split(/\s+/).filter(Boolean);
    let visible = 0;
    for (const { node, text } of searchable) {
      node.hidden = !words.every((word) => text.includes(word));
      if (!node.hidden) visible++;
    }
    document.getElementById('affix-count').textContent = `显示 ${visible} / ${families.length} 类词缀`;
    document.getElementById('affix-empty').hidden = visible !== 0;
  }
  query.addEventListener('input', filter);
  filter();
})();
