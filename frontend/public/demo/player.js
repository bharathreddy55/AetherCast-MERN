const shows = [
  {
    "id": "tech", "category": "Technology", "show": "Signal Path", "host": "Mira Rao",
    "title": "The second before play",
    "text": "Tap play, and your phone starts a tiny race. It needs the next few seconds of sound before you finish hearing the first ones. That little head start is the buffer. It's why a train can slip into a tunnel and your podcast can keep going."
  },
  {
    "id": "education", "category": "Science", "show": "Field Notes", "host": "Theo Park",
    "title": "A sky full of time",
    "text": "Look up at the moon. The light reaching your eyes left its surface just over a second ago. Now look for the brightest star in the night sky, Sirius. Its light has been traveling for more than eight years. One glance takes in two different pasts."
  },
  {
    "id": "business", "category": "Business", "show": "Open Early", "host": "Isha Roy",
    "title": "Counting the last loaf",
    "text": "At closing time, a baker counts three unsold loaves. Yesterday, the shelves were empty by noon. Which day was better? To answer that, she starts tracking something the register misses. How many people asked for bread after the last loaf was gone?"
  },
  {
    "id": "entertainment", "category": "Culture", "show": "Off Script", "host": "Leo Shah",
    "title": "The art of a pause",
    "text": "Try telling a story and stopping just before the last word. Listen to the room. For a moment, everyone is writing their own ending. That's what I love about a pause on stage. It's the one line the audience gets to deliver."
  }
];

const find = selector => document.querySelector(selector);
const saved = new Set();
const search = find('input');
const audio = find('audio');
const catalog = find('#catalog');
const save = find('#save');
const artwork = show => 'artwork/' + show.id + '_cover.jpg';
let selected = shows[0];
let filter = 'All';

function renderCatalog() {
  const query = search.value.trim().toLowerCase();
  for (const button of find('nav').children) {
    button.setAttribute('aria-pressed', button.value === filter);
    if (button.value === 'Saved') button.textContent = 'Saved (' + saved.size + ')';
  }
  catalog.replaceChildren();
  for (const show of shows) {
    if (filter === 'Saved' ? !saved.has(show) : filter !== 'All' && filter !== show.category) continue;
    if (![show.show, show.title, show.host, show.category].some(value => value.toLowerCase().includes(query))) continue;
    const card = document.createElement('button');
    card.innerHTML = '<img alt=""><span><b></b><strong></strong><small></small></span>';
    card.querySelector('img').src = artwork(show);
    card.querySelector('b').textContent = show.category;
    card.querySelector('strong').textContent = show.show;
    card.querySelector('small').textContent = show.title;
    card.setAttribute('aria-pressed', selected === show);
    card.onclick = () => {
      if (selected !== show) selectEpisode(show);
      if (matchMedia('(max-width: 800px)').matches) find('aside').scrollIntoView();
    };
    catalog.append(card);
  }
  const empty = find('#empty');
  empty.hidden = !!catalog.childElementCount;
  empty.textContent = filter === 'Saved' && !saved.size
    ? 'Select a show and choose Save to add it here.'
    : 'No matches. Try another search or filter.';
}

function updateSave() {
  save.textContent = saved.has(selected) ? '✓ Saved' : '+ Save';
  save.setAttribute('aria-pressed', saved.has(selected));
}

function selectEpisode(show) {
  selected = show;
  find('#cover').src = artwork(show);
  find('h2').textContent = show.title;
  find('#byline').textContent = show.show + ' · ' + show.host;
  find('#script').textContent = show.text;
  audio.src = 'demo/' + show.id + '.wav';
  updateSave();
  renderCatalog();
}

for (const label of ['All', ...new Set(shows.map(show => show.category)), 'Saved']) {
  const button = document.createElement('button');
  button.textContent = button.value = label;
  button.onclick = () => {
    filter = label;
    renderCatalog();
  };
  find('nav').append(button);
}
save.onclick = () => {
  if (saved.has(selected)) saved.delete(selected);
  else saved.add(selected);
  updateSave();
  renderCatalog();
};
search.oninput = renderCatalog;
selectEpisode(selected);
