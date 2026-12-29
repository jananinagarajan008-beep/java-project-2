const events = [
  { year: "c. 2600 BCE", sort: -2600, era: "ancient", title: "Indus Valley Civilisation", category: "India", place: "South Asia", symbol: "⌂", description: "The Indus Valley Civilisation developed planned cities such as Harappa and Mohenjo-daro. Its people built organised streets, drainage systems and trade networks, making it one of the great early urban civilisations." },
  { year: "c. 3000 BCE", sort: -3000, era: "ancient", title: "Early writing systems emerge", category: "World", place: "Mesopotamia", symbol: "✎", description: "In ancient Mesopotamia, people developed cuneiform writing. Writing helped record trade, laws, stories and administration, changing how information could be preserved and shared." },
  { year: "776 BCE", sort: -776, era: "ancient", title: "First recorded Olympic Games", category: "Culture", place: "Ancient Greece", symbol: "✦", description: "The first recorded Olympic Games were held at Olympia in ancient Greece. Athletic contests became an important part of Greek religious and cultural life." },
  { year: "322 BCE", sort: -322, era: "ancient", title: "Rise of the Maurya Empire", category: "India", place: "Indian subcontinent", symbol: "♛", description: "Chandragupta Maurya established the Maurya Empire, one of the largest empires in ancient Indian history. Its administration and later Emperor Ashoka's reign left a lasting influence." },
  { year: "c. 105 CE", sort: 105, era: "ancient", title: "Paper-making developed in China", category: "Science", place: "China", symbol: "▤", description: "Paper-making techniques were developed and improved in China. Paper later spread across regions and became an important medium for education, communication and record keeping." },
  { year: "476 CE", sort: 476, era: "ancient", title: "End of the Western Roman Empire", category: "World", place: "Western Europe", symbol: "🏛", description: "The deposition of the last western Roman emperor is traditionally used as a marker for the end of the Western Roman Empire. Roman institutions and culture continued to influence Europe." },
  { year: "622 CE", sort: 622, era: "medieval", title: "The Hijra", category: "World", place: "Arabian Peninsula", symbol: "☾", description: "The migration of Prophet Muhammad and his followers from Mecca to Medina in 622 CE became a foundational event in Islamic history and marks the beginning of the Islamic calendar." },
  { year: "c. 1206", sort: 1206, era: "medieval", title: "Delhi Sultanate begins", category: "India", place: "Delhi, India", symbol: "♜", description: "The Delhi Sultanate was established in the early thirteenth century. A succession of dynasties ruled large parts of the Indian subcontinent and shaped its political and cultural history." },
  { year: "1215", sort: 1215, era: "medieval", title: "Magna Carta sealed", category: "World", place: "England", symbol: "📜", description: "King John of England sealed Magna Carta in 1215. Although its original purpose was limited, it later became an influential symbol in the development of ideas about law and limits on royal power." },
  { year: "c. 1450", sort: 1450, era: "medieval", title: "Printing press spreads in Europe", category: "Science", place: "Europe", symbol: "▤", description: "Johannes Gutenberg's movable-type printing technology helped make books faster and less expensive to produce in Europe, supporting the spread of knowledge and ideas." },
  { year: "1526", sort: 1526, era: "modern", title: "Mughal Empire founded", category: "India", place: "Indian subcontinent", symbol: "♛", description: "Babur founded the Mughal Empire after the First Battle of Panipat. The empire later became known for its administration, architecture, art and cultural achievements." },
  { year: "1776", sort: 1776, era: "modern", title: "American Declaration of Independence", category: "World", place: "North America", symbol: "✒", description: "The Thirteen Colonies adopted the Declaration of Independence on 4 July 1776, announcing their separation from Great Britain and expressing influential ideas about rights and government." },
  { year: "1789", sort: 1789, era: "modern", title: "French Revolution begins", category: "World", place: "France", symbol: "⚑", description: "The French Revolution began in 1789 amid financial crisis and demands for political change. It transformed France and influenced political movements around the world." },
  { year: "1857", sort: 1857, era: "modern", title: "Indian Rebellion of 1857", category: "India", place: "India", symbol: "⚔", description: "A major uprising against East India Company rule began in 1857. It had many causes and participants and led to the end of Company rule and the beginning of direct British Crown rule in India." },
  { year: "1947", sort: 1947, era: "contemporary", title: "India gains independence", category: "India", place: "India", symbol: "🇮🇳", description: "India became independent from British rule on 15 August 1947. Independence was accompanied by Partition, which caused mass displacement and profound human suffering." },
  { year: "1969", sort: 1969, era: "contemporary", title: "First humans walk on the Moon", category: "Science", place: "Moon", symbol: "☾", description: "Apollo 11 astronauts Neil Armstrong and Buzz Aldrin became the first humans to walk on the Moon in July 1969. The mission was a landmark in space exploration." },
  { year: "1989", sort: 1989, era: "contemporary", title: "Berlin Wall opens", category: "World", place: "Berlin, Germany", symbol: "▥", description: "The opening of the Berlin Wall in November 1989 became a powerful symbol of the end of the Cold War division of Europe and helped lead toward German reunification." },
  { year: "2007", sort: 2007, era: "contemporary", title: "Modern smartphone era accelerates", category: "Science", place: "United States", symbol: "▣", description: "The first iPhone was introduced in 2007, helping popularise touchscreen smartphones and changing how many people communicate, access information and use digital services." }
];

const timelineList = document.getElementById("timelineList");
const searchInput = document.getElementById("searchInput");
const eventCount = document.getElementById("eventCount");
const noResults = document.getElementById("noResults");
let activeFilter = "All";
let activeEra = "all";
let selectedIndex = 0;

function getVisibleEvents() {
  const query = searchInput.value.trim().toLowerCase();
  return events.filter(event => {
    const matchesFilter = activeFilter === "All" || event.category === activeFilter;
    const matchesEra = activeEra === "all" || event.era === activeEra;
    const searchable = `${event.title} ${event.year} ${event.category} ${event.place} ${event.description}`.toLowerCase();
    return matchesFilter && matchesEra && searchable.includes(query);
  });
}

function renderTimeline() {
  const visible = getVisibleEvents();
  eventCount.textContent = visible.length;
  noResults.hidden = visible.length !== 0;

  timelineList.innerHTML = visible.map(event => {
    const originalIndex = events.indexOf(event);
    return `<article class="timeline-item">
      <button class="event-button ${originalIndex === selectedIndex ? "selected" : ""}" data-index="${originalIndex}" type="button">
        <span class="event-year">${event.year}</span>
        <span class="event-info"><strong>${event.title}</strong><small>${event.place} · ${event.category}</small></span>
        <span class="event-arrow">›</span>
      </button>
    </article>`;
  }).join("");

  if (visible.length) {
    const selectedIsVisible = visible.some(event => events.indexOf(event) === selectedIndex);
    if (!selectedIsVisible) selectedIndex = events.indexOf(visible[0]);
    showDetails(events[selectedIndex]);
    timelineList.querySelectorAll(".event-button").forEach(button => {
      button.classList.toggle("selected", Number(button.dataset.index) === selectedIndex);
    });
  } else {
    document.getElementById("detailDate").textContent = "NO MATCHING EVENTS";
    document.getElementById("detailTitle").textContent = "Try another search.";
    document.getElementById("detailDescription").textContent = "Change the category or time period to explore more historical moments.";
    document.getElementById("detailCategory").textContent = "History explorer";
    document.getElementById("detailSymbol").textContent = "⌕";
  }
}

function showDetails(event) {
  document.getElementById("detailDate").textContent = event.year.toUpperCase();
  document.getElementById("detailTitle").textContent = event.title;
  document.getElementById("detailDescription").textContent = event.description;
  document.getElementById("detailCategory").textContent = `${event.category} · ${event.place}`;
  document.getElementById("detailSymbol").textContent = event.symbol;
}

timelineList.addEventListener("click", event => {
  const button = event.target.closest("[data-index]");
  if (!button) return;
  selectedIndex = Number(button.dataset.index);
  renderTimeline();
});

searchInput.addEventListener("input", renderTimeline);

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll(".filter").forEach(item => item.classList.toggle("active", item === button));
    renderTimeline();
  });
});

document.querySelectorAll(".era").forEach(button => {
  button.addEventListener("click", () => {
    activeEra = button.dataset.era;
    document.querySelectorAll(".era").forEach(item => item.classList.toggle("active", item === button));
    renderTimeline();
  });
});

renderTimeline();
