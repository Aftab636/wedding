/*
  WEDDING CONTENT — edit this section first:
  - Set the couple/family names, welcome text, and event details.
  - Replace each event mapUrl and MAIN_VENUE.mapUrl with your own Google Maps links.
  - WEDDING_DATE is the Baraat date; set each event's countdownDate for its start time.
  - Edit SHARED_EVENT_MENU below to update the current menu for all events.
  - Assign different arrays in EVENT_MENUS if an event needs its own dishes.
  - Put the music file at /audio/music.mp3.
  - Share event-specific links such as ?invite=mehndi or combine ids with commas.
*/
const WEDDING_DATE = new Date("2026-12-10T19:00:00");
const BRIDE_NAME = "Anmol";
const GROOM_NAME = "Tariq";
const BRIDE_DISPLAY_NAME = "Anmol Arshad";
const GROOM_DISPLAY_NAME = "Mehar Tariq";
const BRIDE_PARENTAGE = "Daughter of Muhammad Arshad";
const GROOM_PARENTAGE = "Son of Muhammad Arif";
const WELCOME_MESSAGE = "Together with our families, we joyfully invite you to celebrate our wedding.";
const BRIDE_FAMILY = "[Bride's parents' names]";
const GROOM_FAMILY = "[Groom's parents' names]";
const MAIN_VENUE = {
  name: "Al-Ghani Palace Marriage Hall",
  address: "5F32+QWP, Kasur, Pakistan",
  mapUrl: "" // Optional: paste a Google Maps URL here
};

// Add, remove, or edit event objects to change the celebration cards.
const EVENTS = [
  {
    id: "mehndi",
    name: "Mehndi",
    date: "9 December 2026",
    countdownDate: "2026-12-09T19:00:00",
    time: "7:00–10:00 PM",
    venue: "Home",
    address: "",
    mapUrl: ""
  },
  {
    id: "baraat",
    name: "Baraat",
    date: "10 December 2026",
    countdownDate: WEDDING_DATE,
    time: "7:00–10:00 PM",
    venue: "Al-Ghani Palace Marriage Hall",
    address: "5F32+QWP, Kasur, Pakistan",
    mapUrl: ""
  },
  {
    id: "walima",
    name: "Walima",
    date: "11 December 2026",
    countdownDate: "2026-12-11T19:00:00",
    time: "7:00–10:00 PM",
    venue: "Shehnai BANQUET HALL",
    address: "Shehnai شہنائی بینکوئٹ ہال, Kasur - Ganda Singh Wala Road, Pakistan",
    mapUrl: ""
  }
];

const SHARED_EVENT_MENU = [
  { name: "Starters", icon: "starter", dishes: ["Water", "Cold drinks", "Biryani", "Salad"] },
  { name: "Main Course", icon: "main", dishes: ["Beef qorma"] },
  { name: "Breads & Sides", icon: "sides", dishes: ["Naan"] },
  { name: "Desserts", icon: "dessert", dishes: ["Feerni"] }
];
const EVENT_MENUS = {
  mehndi: SHARED_EVENT_MENU,
  baraat: SHARED_EVENT_MENU,
  walima: SHARED_EVENT_MENU
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const dateFormatter = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "long",
  year: "numeric"
});
const MENU_ICON_PATHS = {
  starter: '<ellipse class="food-fill" cx="32" cy="39" rx="23" ry="13"/><path d="M9 39c3 9 11 14 23 14s20-5 23-14"/><path class="food-fill" d="m15 34 7-12 8 12zm17 0 7-12 8 12z"/><circle class="food-accent" cx="24" cy="42" r="2"/><circle class="food-accent" cx="37" cy="42" r="2"/><path d="M24 28h1m14 0h1"/>',
  main: '<path class="food-fill" d="M10 35h44c-1 12-9 19-22 19s-21-7-22-19z"/><path d="M10 35c4-5 40-5 44 0"/><path class="food-fill" d="M18 33c-2-4 1-8 6-8s8 4 6 8zm16 0c-2-4 1-8 6-8s8 4 6 8z"/><path class="food-accent" d="M29 24c-5-5-2-9 2-11 4 4 4 8-2 11zm4 1c2-6 7-7 10-4-2 5-5 7-10 4z"/>',
  sides: '<ellipse class="food-fill" cx="26" cy="39" rx="20" ry="13" transform="rotate(-12 26 39)"/><ellipse class="food-fill" cx="40" cy="29" rx="17" ry="11" transform="rotate(12 40 29)"/><path d="M15 37c5-3 10-3 15 0m3-12c4-2 8-2 12 0"/><circle class="food-accent" cx="21" cy="42" r="1.5"/><circle class="food-accent" cx="39" cy="31" r="1.5"/>',
  dessert: '<path class="food-fill" d="M13 35h38c-1 11-8 17-19 17s-18-6-19-17z"/><ellipse class="food-fill" cx="32" cy="35" rx="19" ry="6"/><path d="M48 13 38 32"/><circle class="food-accent" cx="27" cy="33" r="1.5"/><circle class="food-accent" cx="36" cy="36" r="1.5"/><path class="food-accent" d="M30 30c2-5 6-5 8-3-2 4-5 5-8 3z"/>'
};
const monthYearFormatter = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric"
});
const dayFormatter = new Intl.DateTimeFormat("en", { day: "numeric" });

function resolveInvitation() {
  const rawIds = new URLSearchParams(window.location.search).get("invite");
  if (!rawIds || rawIds.trim().toLowerCase() === "all") {
    return { events: EVENTS, personalized: false };
  }

  const eventIds = new Set(rawIds.split(",").map(id => id.trim().toLowerCase()).filter(Boolean));
  const events = EVENTS.filter(event => eventIds.has(event.id));
  if (events.length === 0) {
    console.warn(`No wedding events match the invitation link "${rawIds}". Showing all events.`);
    return { events: EVENTS, personalized: false };
  }

  return { events, personalized: events.length < EVENTS.length };
}

const INVITATION = resolveInvitation();

function invitationDateLabel() {
  if (!INVITATION.personalized) return dateFormatter.format(WEDDING_DATE);

  const dates = INVITATION.events
    .map(event => new Date(event.countdownDate))
    .filter(date => !Number.isNaN(date.getTime()))
    .sort((first, second) => first - second);
  if (dates.length === 0) return dateFormatter.format(WEDDING_DATE);
  if (dates.length === 1) return dateFormatter.format(dates[0]);

  const first = dates[0];
  const last = dates[dates.length - 1];
  const sameMonthAndYear = first.getFullYear() === last.getFullYear()
    && first.getMonth() === last.getMonth();
  return sameMonthAndYear
    ? `${dayFormatter.format(first)}–${dayFormatter.format(last)} ${monthYearFormatter.format(last)}`
    : `${dateFormatter.format(first)} – ${dateFormatter.format(last)}`;
}

function setInvitationContent() {
  $("#bride-name").textContent = BRIDE_DISPLAY_NAME;
  $("#groom-name").textContent = GROOM_DISPLAY_NAME;
  $("#bride-parentage").textContent = BRIDE_PARENTAGE;
  $("#groom-parentage").textContent = GROOM_PARENTAGE;
  $("#envelope-names").textContent = `${BRIDE_NAME} & ${GROOM_NAME}`;
  $("#bride-family").textContent = BRIDE_FAMILY;
  $("#groom-family").textContent = GROOM_FAMILY;
  const eventNames = INVITATION.events.map(event => event.name);
  const invitationName = eventNames.length === 1
    ? eventNames[0]
    : `${eventNames.slice(0, -1).join(", ")} and ${eventNames[eventNames.length - 1]}`;
  $("#welcome-message").textContent = INVITATION.personalized
    ? `We joyfully invite you to join us for ${invitationName}.`
    : WELCOME_MESSAGE;
  $("#events-title").textContent = INVITATION.personalized
    ? `You're invited to ${invitationName}`
    : "The celebrations";
  $("#countdown-title").textContent = INVITATION.personalized
    ? `Countdown to ${INVITATION.events[0].name}`
    : "Counting down to our day";
  if (INVITATION.personalized && INVITATION.events.length > 1) {
    $("#countdown-note").textContent = "The countdown is to your first invited event.";
  }
  $("#footer-bride").textContent = BRIDE_NAME;
  $("#footer-groom").textContent = GROOM_NAME;

  const dateLabel = Number.isNaN(WEDDING_DATE.getTime())
    ? "[Wedding Date]"
    : invitationDateLabel();
  $("#wedding-date-label").textContent = dateLabel;
  $("#footer-date").textContent = dateLabel;

  const firstInitial = name => name.trim().startsWith("[") ? "" : name.trim().charAt(0);
  const initials = `${firstInitial(BRIDE_NAME) || "B"}&${firstInitial(GROOM_NAME) || "G"}`;
  $("#wax-seal-text").textContent = initials;
}

function svgIcon(name) {
  const paths = {
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "19");
  svg.setAttribute("height", "19");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.7");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  svg.innerHTML = paths[name];
  return svg;
}

function eventHasLocation(event) {
  const venue = event.venue?.trim() || "";
  const address = event.address?.trim() || "";
  if (venue.toLowerCase() === "home" && !address) return false;
  return [venue, address].some(value => value && !value.startsWith("["));
}

function mapsSearchUrl(event) {
  const mapUrl = event.mapUrl?.trim() || "";
  if (mapUrl) {
    try {
      const url = new URL(mapUrl);
      if (url.protocol === "https:" || url.protocol === "http:") return url.href;
    } catch {
      console.warn(`Invalid Google Maps URL for ${event.name}; using the venue search instead.`);
    }
  }
  const venue = event.venue?.trim() || "";
  const address = event.address?.trim() || "";
  if (venue.toLowerCase() === "home" && !address) return "";
  const query = [venue, address].filter(value => value && !value.startsWith("[")).join(", ");
  return query ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}` : "";
}

function configureMapLink(link, event) {
  const url = mapsSearchUrl(event);
  if (!url) {
    link.href = "#events";
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", clickEvent => clickEvent.preventDefault());
    return;
  }
  link.href = url;
}

function addEventRow(card, iconName, content) {
  const row = document.createElement("div");
  row.className = "event-row";
  const icon = document.createElement("span");
  icon.className = "event-icon";
  icon.append(svgIcon(iconName));
  row.append(icon, content);
  card.append(row);
}

function createEventCard(event, index) {
  const card = document.createElement("article");
  card.className = `event-card reveal ${index % 2 === 0 ? "from-left" : "from-right"}`;

  const heading = document.createElement("h3");
  const flower = document.createElement("span");
  flower.setAttribute("aria-hidden", "true");
  flower.textContent = "✧";
  heading.append(flower, document.createTextNode(event.name));
  card.append(heading);

  const date = document.createElement("p");
  date.className = "event-date";
  date.textContent = event.date;
  addEventRow(card, "calendar", date);

  const time = document.createElement("p");
  time.className = "event-time";
  time.textContent = event.time;
  addEventRow(card, "clock", time);

  const location = document.createElement("div");
  const venue = document.createElement("p");
  venue.className = "event-venue";
  venue.textContent = event.venue;
  const address = document.createElement("small");
  address.className = "event-address";
  const addressSegments = event.address.match(/[\u0600-\u06FF]+|[^\u0600-\u06FF]+/g) || [];
  addressSegments.forEach(segment => {
    if (/[\u0600-\u06FF]/.test(segment)) {
      const urdu = document.createElement("bdi");
      urdu.lang = "ur";
      urdu.dir = "rtl";
      urdu.textContent = segment;
      address.append(urdu);
    } else {
      address.append(document.createTextNode(segment));
    }
  });
  location.append(venue, address);
  addEventRow(card, "pin", location);

  const actions = document.createElement("div");
  actions.className = "event-actions";
  const mapLink = document.createElement("a");
  mapLink.className = "button button-map";
  mapLink.target = "_blank";
  mapLink.rel = "noopener";
  mapLink.textContent = "View on Google Maps";
  configureMapLink(mapLink, event);
  actions.append(mapLink);
  card.append(actions);
  return card;
}

function renderEvents() {
  const eventGrid = $("#event-grid");
  eventGrid.classList.toggle("single-event", INVITATION.events.length === 1);
  INVITATION.events.forEach((event, index) => eventGrid.append(createEventCard(event, index)));

  const mainVenue = {
    id: "main",
    name: MAIN_VENUE.name,
    venue: MAIN_VENUE.name,
    address: MAIN_VENUE.address,
    mapUrl: MAIN_VENUE.mapUrl
  };
  const mainVenueHasMap = eventHasLocation(mainVenue) || Boolean(mainVenue.mapUrl.trim());
  const includesBaraat = INVITATION.events.some(event => event.id === "baraat");
  const mapEvent = (!INVITATION.personalized || includesBaraat) && mainVenueHasMap
    ? mainVenue
    : INVITATION.events.find(eventHasLocation);
  const mapCard = $("#map-card");
  mapCard.hidden = !mapEvent;
  if (!mapEvent) return;

  const venueLabel = [mapEvent.venue, mapEvent.address]
    .filter(value => value && !value.startsWith("["))
    .join(" — ");
  $("#map-venue-name").textContent = venueLabel || "Main celebration venue";
  const mapUrl = mapEvent.mapUrl?.trim() || "";
  const hasMapEmbed = mapEvent.id === "main" && Boolean(mapUrl)
    || /\/maps\/embed(?:\?|$)|[?&]output=embed/i.test(mapUrl);
  const hasVenue = eventHasLocation(mapEvent);
  if (hasMapEmbed || hasVenue) {
    const query = [mapEvent.venue, mapEvent.address]
      .filter(value => value && !value.startsWith("["))
      .join(", ");
    const embedUrl = hasMapEmbed
      ? mapUrl
      : `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
    $("#map-frame").hidden = false;
    $("#map-frame").src = embedUrl;
    $("#map-placeholder").hidden = true;
  } else {
    const iframe = $("#map-frame");
    iframe.hidden = true;
  }
  configureMapLink($("#main-directions"), mapEvent);
}

function createMenuCard(category) {
  const card = document.createElement("button");
  card.className = "menu-card reveal";
  card.type = "button";
  card.setAttribute("aria-pressed", "false");
  card.setAttribute("aria-label", `${category.name} — tap to see dishes`);

  const inner = document.createElement("span");
  inner.className = "menu-card-inner";
  const front = document.createElement("span");
  front.className = "menu-card-face menu-card-front";
  const seal = document.createElement("span");
  seal.className = "menu-seal";
  seal.textContent = `${BRIDE_NAME.trim().charAt(0) || "B"}&${GROOM_NAME.trim().charAt(0) || "G"}`;
  seal.setAttribute("aria-hidden", "true");
  const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  icon.classList.add("menu-icon");
  icon.setAttribute("viewBox", "0 0 64 64");
  icon.setAttribute("fill", "none");
  icon.setAttribute("stroke", "currentColor");
  icon.setAttribute("stroke-width", "2.4");
  icon.setAttribute("stroke-linecap", "round");
  icon.setAttribute("stroke-linejoin", "round");
  icon.innerHTML = MENU_ICON_PATHS[category.icon];
  icon.setAttribute("aria-hidden", "true");
  const frontName = document.createElement("span");
  frontName.className = "menu-card-name";
  frontName.textContent = category.name;
  const hint = document.createElement("span");
  hint.className = "menu-card-hint";
  hint.textContent = "Tap to see dishes";
  front.append(seal, icon, frontName, hint);

  const back = document.createElement("span");
  back.className = "menu-card-face menu-card-back";
  back.setAttribute("aria-hidden", "true");
  const backName = document.createElement("span");
  backName.className = "menu-card-name";
  backName.textContent = category.name;
  const dishes = document.createElement("ul");
  category.dishes.forEach(dish => {
    const item = document.createElement("li");
    item.textContent = dish;
    dishes.append(item);
  });
  back.append(backName, dishes);
  inner.append(front, back);
  card.append(inner);

  card.addEventListener("click", () => {
    const isFlipped = card.classList.toggle("is-flipped");
    card.setAttribute("aria-pressed", String(isFlipped));
    card.setAttribute("aria-label", `${category.name} — ${isFlipped ? "tap to return" : "tap to see dishes"}`);
    front.setAttribute("aria-hidden", String(isFlipped));
    back.setAttribute("aria-hidden", String(!isFlipped));
  });
  return card;
}

function renderMenus() {
  const tabs = $("#menu-tabs");
  const grid = $("#menu-grid");
  const availableEvents = INVITATION.events.filter(event => EVENT_MENUS[event.id]);
  if (availableEvents.length === 0) return;

  const showMenu = (selectedEvent, shouldObserve = true) => {
    $$(".menu-tab", tabs).forEach(tab => {
      const selected = tab.dataset.eventId === selectedEvent.id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
    });
    grid.setAttribute("aria-labelledby", `menu-tab-${selectedEvent.id}`);
    grid.replaceChildren(...EVENT_MENUS[selectedEvent.id].map(createMenuCard));
    if (shouldObserve) observeReveals();
  };

  availableEvents.forEach((event, index) => {
    const tab = document.createElement("button");
    tab.className = "menu-tab";
    tab.id = `menu-tab-${event.id}`;
    tab.type = "button";
    tab.role = "tab";
    tab.dataset.eventId = event.id;
    tab.textContent = event.name;
    tab.setAttribute("aria-controls", "menu-grid");
    tab.setAttribute("aria-selected", String(index === 0));
    tab.tabIndex = index === 0 ? 0 : -1;
    tab.addEventListener("click", () => showMenu(event));
    tab.addEventListener("keydown", keyEvent => {
      const currentIndex = availableEvents.findIndex(item => item.id === event.id);
      let nextIndex = currentIndex;
      if (keyEvent.key === "ArrowRight") nextIndex = (currentIndex + 1) % availableEvents.length;
      else if (keyEvent.key === "ArrowLeft") nextIndex = (currentIndex - 1 + availableEvents.length) % availableEvents.length;
      else if (keyEvent.key === "Home") nextIndex = 0;
      else if (keyEvent.key === "End") nextIndex = availableEvents.length - 1;
      else return;
      keyEvent.preventDefault();
      const nextEvent = availableEvents[nextIndex];
      $(`#menu-tab-${nextEvent.id}`).focus();
      showMenu(nextEvent);
    });
    tabs.append(tab);
  });

  showMenu(availableEvents[0], false);
}

function renderCountdown() {
  const labels = ["Days", "Hours", "Minutes", "Seconds"];
  const grid = $("#countdown-grid");
  const countdownDate = INVITATION.personalized
    ? new Date(INVITATION.events[0]?.countdownDate || WEDDING_DATE)
    : WEDDING_DATE;
  labels.forEach(label => {
    const box = document.createElement("div");
    box.className = "countdown-box reveal";
    box.innerHTML = `<strong>00</strong><span>${label}</span>`;
    grid.append(box);
  });

  if (Number.isNaN(countdownDate.getTime())) {
    $("#countdown-note").textContent = "Set a valid countdownDate on the invited event near the top of script.js.";
    return;
  }

  function updateCountdown() {
    const secondsLeft = Math.max(0, Math.floor((countdownDate.getTime() - Date.now()) / 1000));
    const values = [
      Math.floor(secondsLeft / 86400),
      Math.floor((secondsLeft % 86400) / 3600),
      Math.floor((secondsLeft % 3600) / 60),
      secondsLeft % 60
    ];

    $$(".countdown-box strong", grid).forEach((number, index) => {
      const value = String(values[index]).padStart(2, "0");
      if (number.textContent !== value) {
        number.textContent = value;
        number.classList.remove("flip");
        void number.offsetWidth;
        number.classList.add("flip");
      }
    });

    if (secondsLeft === 0) $("#countdown-note").textContent = "Today is the day. We can't wait to celebrate with you!";
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
}

function splitHeroNames() {
  ["#bride-name", "#groom-name"].forEach((selector, nameIndex) => {
    const element = $(selector);
    const name = element.textContent;
    element.setAttribute("aria-label", name);
    element.replaceChildren(...[...name].map((character, index) => {
      const letter = document.createElement("span");
      letter.textContent = character === " " ? "\u00a0" : character;
      letter.style.animationDelay = `${(nameIndex ? 2.3 : .55) + index * .065}s`;
      return letter;
    }));
  });
}

function createFallingLeaves() {
  const container = $("#falling-leaves");
  for (let index = 0; index < 22; index += 1) {
    const leaf = document.createElement("i");
    leaf.className = "leaf";
    leaf.style.left = `${Math.random() * 100}%`;
    leaf.style.setProperty("--drift", `${Math.random() * 150 - 75}px`);
    leaf.style.width = `${10 + Math.random() * 10}px`;
    leaf.style.height = `${16 + Math.random() * 12}px`;
    leaf.style.animationDuration = `${8 + Math.random() * 9}s`;
    leaf.style.animationDelay = `${-Math.random() * 14}s`;
    container.append(leaf);
  }
}

function observeReveals() {
  const elements = $$(".reveal");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach(element => element.classList.add("is-visible"));
    return;
  }

  const stagger = (selector, interval) => {
    $$(selector).forEach((element, index) => {
      element.style.transitionDelay = `${index * interval}s`;
    });
  };
  stagger(".countdown-box", 0.18);
  stagger(".event-card", 0.3);
  stagger(".menu-card", 0.1);
  stagger(".family-grid .reveal", 0.22);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  elements.forEach(element => observer.observe(element));
}

function setupNavigation() {
  const nav = $("#site-nav");
  const menuToggle = $("#menu-toggle");
  const navLinks = $("#nav-links");
  const links = $$(".nav-links a");
  const sections = links.map(link => $(link.getAttribute("href"))).filter(Boolean);

  const updateScrollState = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    $("#scroll-progress").style.width = `${Math.min(100, progress)}%`;
    nav.classList.toggle("is-sticky", window.scrollY > 50);
  };
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("is-open", !isOpen);
  });

  links.forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  }));

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    sections.forEach(section => sectionObserver.observe(section));
  }
}

function setupInvitationOpening() {
  const intro = $("#intro");
  const hero = $("#home");
  let opened = false;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const openingDelay = reducedMotion ? 0 : 1750;
  const pageRevealDelay = reducedMotion ? 0 : 300;

  const unlockAfterFade = event => {
    if (event.target !== intro || event.propertyName !== "opacity") return;
    document.documentElement.classList.remove("invitation-locked");
    intro.removeEventListener("transitionend", unlockAfterFade);
  };

  function openInvitation() {
    if (opened) return;
    opened = true;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) createFallingLeaves();
    window.scrollTo(0, 0);
    intro.classList.add("is-opening");
    window.setTimeout(() => {
      intro.classList.add("is-gone");
      if (reducedMotion) {
        document.documentElement.classList.remove("invitation-locked");
      } else {
        intro.addEventListener("transitionend", unlockAfterFade);
      }
      window.setTimeout(() => {
        hero.classList.add("is-ready");
      }, pageRevealDelay);
    }, openingDelay);
    playMusic();
  }

  $("#open-invitation").addEventListener("click", openInvitation);
  $("#envelope").addEventListener("click", openInvitation);
}

async function playMusic() {
  const audio = $("#background-music");
  const toggle = $("#music-toggle");
  try {
    await audio.play();
    toggle.setAttribute("aria-pressed", "true");
    toggle.setAttribute("aria-label", "Pause background music");
    $(".music-icon", toggle).textContent = "Ⅱ";
    $("#music-status").textContent = "Background music playing.";
  } catch (error) {
    toggle.setAttribute("aria-pressed", "false");
    toggle.setAttribute("aria-label", "Play background music");
    $("#music-status").textContent = "Music could not be played. Check the file at audio/music.mp3 and your browser playback settings.";
  }
}

function setupMusic() {
  const audio = $("#background-music");
  const toggle = $("#music-toggle");
  toggle.addEventListener("click", async () => {
    if (audio.paused) {
      await playMusic();
      return;
    }
    audio.pause();
    toggle.setAttribute("aria-pressed", "false");
    toggle.setAttribute("aria-label", "Play background music");
    $(".music-icon", toggle).textContent = "♪";
    $("#music-status").textContent = "Background music paused.";
  });
  audio.addEventListener("error", () => {
    $("#music-status").textContent = "Music file unavailable. Check the file at audio/music.mp3.";
  });
}

function initialize() {
  setInvitationContent();
  renderEvents();
  renderCountdown();
  renderMenus();
  splitHeroNames();
  observeReveals();
  setupNavigation();
  setupInvitationOpening();
  setupMusic();
}

initialize();
