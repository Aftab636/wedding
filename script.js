/*
  WEDDING CONTENT — edit this section first:
  - Set the couple names, welcome text, event details, and event contacts.
  - Replace each event mapUrl and MAIN_VENUE.mapUrl with your own Google Maps links.
  - WEDDING_DATE is the Baraat date; set each event's countdownDate for its start time.
  - Put the music file at /audio/music.mp3.
  - Share event-specific links such as ?invite=mehndi or combine ids with commas.
*/
const WEDDING_DATE = new Date("2026-12-10T19:00:00");
const BRIDE_NAME = "Anmol";
const GROOM_NAME = "Tariq";
const BRIDE_DISPLAY_NAME = "Anmol Arshad";
const GROOM_DISPLAY_NAME = "Mehar Tariq";
const WELCOME_MESSAGE = "Together with our families, we joyfully invite you to celebrate our wedding.";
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
    nameUrdu: "مہندی",
    chapterTitle: "Dholki night",
    contact: { name: "M Aftab", phone: "+923090671822", displayPhone: "03090671822" },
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
    nameUrdu: "بارات",
    chapterTitle: "The main event",
    contact: { name: "Mian Nayyab", phone: "+923096564166", displayPhone: "03096564166" },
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
    nameUrdu: "ولیمہ",
    chapterTitle: "The reception",
    contact: { name: "Mehar Tariq", phone: "+923009796795", displayPhone: "0300 9796795" },
    date: "11 December 2026",
    countdownDate: "2026-12-11T19:00:00",
    time: "7:00–10:00 PM",
    venue: "Shehnai BANQUET HALL",
    address: "Shehnai شہنائی بینکوئٹ ہال, Kasur - Ganda Singh Wala Road, Pakistan",
    mapUrl: ""
  }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const dateFormatter = new Intl.DateTimeFormat("en", {
  day: "numeric",
  month: "long",
  year: "numeric"
});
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
  $("#opening-bride-name").textContent = BRIDE_DISPLAY_NAME;
  $("#opening-groom-name").textContent = GROOM_DISPLAY_NAME;
  $("#envelope-names").textContent = `${BRIDE_NAME} & ${GROOM_NAME}`;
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
    pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72c.12.9.34 1.78.65 2.62a2 2 0 0 1-.45 2.11L9 10.74a16 16 0 0 0 4.26 4.26l1.29-1.28a2 2 0 0 1 2.11-.45c.84.31 1.72.53 2.62.65A2 2 0 0 1 22 16.92Z"/>',
    whatsapp: '<path d="M20.5 11.6a8.6 8.6 0 0 1-12.7 7.5L3 20l.9-4.6a8.6 8.6 0 1 1 16.6-3.8Z"/><path d="M8.2 7.7c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.8 1.8c.1.3.1.5-.1.7l-.6.7c-.2.2-.2.4 0 .7.5.8 1.2 1.5 2 2 .3.2.5.2.7 0l.7-.8c.2-.2.4-.3.7-.2l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.7 1.6-.5.5-1.2.7-2 .6-1-.1-2.3-.7-3.7-1.9-1.5-1.3-2.4-2.8-2.7-3.8-.3-1 .1-1.9.4-2.6Z"/>'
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

  const chapterNumber = EVENTS.findIndex(item => item.id === event.id);
  const chapter = document.createElement("p");
  chapter.className = "event-chapter";
  chapter.textContent = `Chapter ${String((chapterNumber < 0 ? index : chapterNumber) + 1).padStart(2, "0")} · ${event.chapterTitle}`;
  card.append(chapter);

  const heading = document.createElement("h3");
  const flower = document.createElement("span");
  flower.className = "event-flower";
  flower.setAttribute("aria-hidden", "true");
  flower.textContent = "✧";
  const englishName = document.createElement("span");
  englishName.className = "event-name-english";
  englishName.textContent = event.name;
  const urduName = document.createElement("span");
  urduName.className = "event-name-urdu";
  urduName.lang = "ur";
  urduName.dir = "rtl";
  urduName.textContent = event.nameUrdu;
  heading.append(flower, englishName, urduName);
  card.append(heading);

  const date = document.createElement("p");
  date.className = "event-date";
  date.textContent = event.date;
  date.prepend(Object.assign(document.createElement("span"), {
    className: "event-field-label",
    textContent: "Date · تاریخ"
  }));
  addEventRow(card, "calendar", date);

  const time = document.createElement("p");
  time.className = "event-time";
  time.textContent = event.time;
  time.prepend(Object.assign(document.createElement("span"), {
    className: "event-field-label",
    textContent: "Time · وقت"
  }));
  addEventRow(card, "clock", time);

  const location = document.createElement("div");
  const venue = document.createElement("p");
  venue.className = "event-venue";
  venue.textContent = event.venue;
  venue.prepend(Object.assign(document.createElement("span"), {
    className: "event-field-label",
    textContent: "Venue · مقام"
  }));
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
  mapLink.textContent = "Directions · راستہ";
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

function createContactCard(event) {
  const card = document.createElement("article");
  card.className = "contact-card reveal";

  const eventName = document.createElement("p");
  eventName.className = "contact-event-name";
  eventName.textContent = event.name;
  const eventNameUrdu = document.createElement("span");
  eventNameUrdu.lang = "ur";
  eventNameUrdu.dir = "rtl";
  eventNameUrdu.textContent = event.nameUrdu;
  eventName.append(eventNameUrdu);

  const icon = document.createElement("span");
  icon.className = "contact-icon";
  icon.append(svgIcon("phone"));

  const label = document.createElement("p");
  label.className = "contact-person-label";
  label.textContent = "Contact person · رابطہ";

  const name = document.createElement("h3");
  name.textContent = event.contact.name;

  const phone = document.createElement("p");
  phone.className = "contact-phone";
  phone.textContent = event.contact.displayPhone;

  const divider = document.createElement("div");
  divider.className = "contact-divider";
  divider.setAttribute("aria-hidden", "true");

  const actions = document.createElement("div");
  actions.className = "contact-actions";
  const call = document.createElement("a");
  call.className = "button button-call";
  call.href = `tel:${event.contact.phone}`;
  call.append(svgIcon("phone"), document.createTextNode("Call"));

  const whatsapp = document.createElement("a");
  whatsapp.className = "button button-whatsapp";
  whatsapp.href = `https://wa.me/${event.contact.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Assalam-o-Alaikum! I have a question about the ${event.name} celebration for ${BRIDE_NAME} & ${GROOM_NAME}.`)}`;
  whatsapp.target = "_blank";
  whatsapp.rel = "noopener";
  whatsapp.append(svgIcon("whatsapp"), document.createTextNode("WhatsApp"));

  actions.append(call, whatsapp);
  card.append(eventName, icon, label, name, phone, divider, actions);
  return card;
}

function renderContacts() {
  const contactGrid = $("#contact-grid");
  contactGrid.classList.add("single-contact");
  const invitedEvent = INVITATION.events[0];
  const contactEvent = INVITATION.events.length === 1
    ? invitedEvent
    : { ...invitedEvent, name: "Wedding", nameUrdu: "شادی" };
  contactGrid.append(createContactCard(contactEvent));
}

function renderCountdown() {
  const labels = [
    ["Days", "دن"],
    ["Hours", "گھنٹے"],
    ["Minutes", "منٹ"],
    ["Seconds", "سیکنڈ"]
  ];
  const grid = $("#countdown-grid");
  const countdownDate = INVITATION.personalized
    ? new Date(INVITATION.events[0]?.countdownDate || WEDDING_DATE)
    : WEDDING_DATE;
  labels.forEach(([label, labelUrdu]) => {
    const box = document.createElement("div");
    box.className = "countdown-box reveal";
    const number = document.createElement("strong");
    number.textContent = "00";
    const englishLabel = document.createElement("span");
    englishLabel.textContent = label;
    const urduLabel = document.createElement("span");
    urduLabel.className = "countdown-label-urdu";
    urduLabel.lang = "ur";
    urduLabel.dir = "rtl";
    urduLabel.textContent = labelUrdu;
    box.append(number, englishLabel, urduLabel);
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
  ["#groom-name", "#bride-name"].forEach((selector, nameIndex) => {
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
  stagger(".contact-card", 0.18);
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
  const envelopeOpenDelay = reducedMotion ? 0 : 1400;
  const openingDelay = reducedMotion ? 0 : 3800;
  const pageRevealDelay = reducedMotion ? 0 : 1000;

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
      intro.classList.add("is-card-emerging");
    }, envelopeOpenDelay);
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
  $("#skip-intro").addEventListener("click", openInvitation);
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
  renderContacts();
  renderCountdown();
  splitHeroNames();
  observeReveals();
  setupNavigation();
  setupInvitationOpening();
  setupMusic();
}

initialize();
