const CURRENCY = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

const SECTIONS = {
  packages: { heading: "Holiday packages", unit: "per person" },
  flights: { heading: "Flights", unit: "per person" },
  hotels: { heading: "Hotels", unit: "per room, per night" },
  trips: { heading: "My trips" }
};

const $ = (id) => document.getElementById(id);
let selected = null;

// Creates an element with text set safely (never as HTML).
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function loadTrips() {
  try {
    const trips = JSON.parse(localStorage.getItem("trips"));
    return Array.isArray(trips) ? trips : [];
  } catch {
    return [];
  }
}

function saveTrips(trips) {
  localStorage.setItem("trips", JSON.stringify(trips));
  $("trip-count").textContent = trips.length;
}

function currentSection() {
  const name = location.hash.slice(1);
  return Object.hasOwn(SECTIONS, name) ? name : "packages";
}

// Hotels: one room holds two travellers, priced for one night.
function totalFor(section, item, travellers) {
  return item.price * (section === "hotels" ? Math.ceil(travellers / 2) : travellers);
}

function travellerCount() {
  return Math.min(8, Math.max(1, parseInt($("travellers").value, 10) || 1));
}

function render() {
  const section = currentSection();
  $("heading").textContent = SECTIONS[section].heading;
  $("sort-wrap").hidden = section === "trips";
  document.querySelectorAll("nav a").forEach((a) =>
    a.classList.toggle("active", a.getAttribute("href") === "#" + section));
  $("results").replaceChildren();
  if (section === "trips") return renderTrips();

  const city = $("destination").value;
  const sort = $("sort").value;
  const items = DATA[section]
    .filter((item) => !city || item.city === city)
    .sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : b.rating - a.rating);

  $("summary").textContent = `${items.length} sample ${items.length === 1 ? "result" : "results"}` + (city ? ` for ${city}` : "");

  for (const item of items) {
    const card = el("article", "card");
    card.append(el("div", "art art-" + item.city.toLowerCase(), item.city));
    const body = el("div", "body");
    body.append(el("h3", "", item.title), el("p", "muted", item.meta), el("p", "rating", `★ ${item.rating.toFixed(1)}`));
    const price = el("p", "price");
    price.append(el("strong", "", CURRENCY.format(item.price)), el("span", "muted", " " + SECTIONS[section].unit));
    const button = el("button", "", "Book");
    button.type = "button";
    button.addEventListener("click", () => openBooking(section, item));
    body.append(price, button);
    card.append(body);
    $("results").append(card);
  }
}

function renderTrips() {
  const trips = loadTrips();
  $("summary").textContent = trips.length
    ? "Demo bookings saved in this browser."
    : "No trips yet. Book a package, flight or hotel to see it here.";

  for (const trip of trips) {
    const card = el("article", "card");
    const body = el("div", "body");
    body.append(
      el("h3", "", trip.title),
      el("p", "muted", `${trip.date} · ${trip.travellers} traveller(s)`),
      el("p", "", `Reference ${trip.ref}`),
      el("p", "price", CURRENCY.format(trip.total))
    );
    const cancel = el("button", "ghost", "Cancel booking");
    cancel.type = "button";
    cancel.addEventListener("click", () => {
      saveTrips(loadTrips().filter((t) => t.ref !== trip.ref));
      render();
    });
    body.append(cancel);
    card.append(body);
    $("results").append(card);
  }
}

function openBooking(section, item) {
  if (!$("date").reportValidity() || !$("travellers").reportValidity()) return;
  const travellers = travellerCount();
  selected = { section, item, travellers, date: $("date").value, total: totalFor(section, item, travellers) };
  $("b-title").textContent = item.title;
  const rooms = section === "hotels" ? ` · ${Math.ceil(travellers / 2)} room(s), 1 night` : "";
  $("b-detail").textContent = `${selected.date} · ${travellers} traveller(s)${rooms}`;
  $("b-total").textContent = CURRENCY.format(selected.total);
  $("booking-form").hidden = false;
  $("booking-done").hidden = true;
  $("booking").showModal();
}

$("booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const ref = "DEMO-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const { item, date, travellers, total } = selected;
  saveTrips([...loadTrips(), { ref, title: item.title, date, travellers, total }]);
  $("b-ref").textContent = ref;
  $("booking-form").hidden = true;
  $("booking-done").hidden = false;
});

$("b-cancel").addEventListener("click", () => $("booking").close());
$("b-close").addEventListener("click", () => $("booking").close());
$("booking").addEventListener("close", render);

$("search").addEventListener("submit", (event) => {
  event.preventDefault();
  if (currentSection() === "trips") location.hash = "packages";
  render();
  document.querySelector("main").scrollIntoView({ behavior: "smooth" });
});

$("sort").addEventListener("change", render);
window.addEventListener("hashchange", () => {
  $("booking").close(); // Back button should not leave the popup open.
  render();
});

for (const city of [...new Set(DATA.packages.map((p) => p.city))].sort()) {
  $("destination").append(new Option(city, city));
}

// Default travel date: two weeks from today. Past dates are not allowed.
const isoDate = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
$("date").min = isoDate(new Date());
$("date").value = isoDate(new Date(Date.now() + 14 * 86400000));

saveTrips(loadTrips());
render();
