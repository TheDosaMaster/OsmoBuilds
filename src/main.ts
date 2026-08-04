import './style.css';

const icons = {
  cpu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="15" x2="23" y2="15"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="15" x2="4" y2="15"/></svg>`,
  user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  monitor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="17"/></svg>`,
  message: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  chevron: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
};

const instagramUrl = 'https://www.instagram.com/osmobuilds/?hl=en';
const contactEmail = 'osmoprebuilts@gmail.com';
const contactPhone = '925 394 8715';
const contactPhoneHref = 'tel:+19253948715';

interface InstagramPost {
  id: string;
  caption: string;
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  mediaUrl: string;
  previewUrl: string;
  permalink: string;
  timestamp: string;
}

interface FormState {
  name: string;
  contact: string;
  budget: string;
  pcPartPickerListUrl: string;
  pcPartPickerListNotes: string;
  useCases: string[];
  useCaseOther: string;
  os: string;
  osOther: string;
  linuxDistro: string;
  rgbPreferred: string;
  caseColor: string;
  specialRequests: string;
  questions: string;
  howHeard: string;
  howHeardOther: string;
}

const state: FormState = {
  name: '',
  contact: '',
  budget: '',
  pcPartPickerListUrl: '',
  pcPartPickerListNotes: '',
  useCases: [],
  useCaseOther: '',
  os: '',
  osOther: '',
  linuxDistro: '',
  rgbPreferred: '',
  caseColor: '',
  specialRequests: '',
  questions: '',
  howHeard: '',
  howHeardOther: '',
};

let isSubmitting = false;

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

function render(): void {
  const app = document.getElementById('app')!;

  app.innerHTML = `
    <div class="ambient-glow" aria-hidden="true"></div>

    <header class="site-header">
      <a class="logo-mark" href="#top" aria-label="OsmoBuilds home">
        <span class="logo-icon">${icons.monitor}</span>
        <span class="logo-text">osmo<span>builds</span></span>
      </a>
      <nav class="site-nav" aria-label="Primary navigation">
        <a href="#past-builds">Past Builds</a>
        <a href="#contact">Contact</a>
        <a href="${instagramUrl}" target="_blank" rel="noreferrer">Instagram</a>
        <a class="nav-cta" href="#build-request">Start a Build</a>
      </nav>
    </header>

    <main id="top">
      <section class="hero-section" aria-labelledby="hero-title">
        <div class="hero-copy">
          <div class="hero-title-typewriter">
            <h1 id="hero-title">osmo<span>builds</span></h1>
          </div>
          <p class="hero-subtitle">Custom gaming, school, streaming, and workstation PCs with clear quoting and clean assembly.</p>
          <div class="hero-actions">
            <a class="primary-link" href="#build-request">Request a build</a>
            <a class="secondary-link" href="${instagramUrl}" target="_blank" rel="noreferrer">View Instagram</a>
          </div>
        </div>
        <div class="hero-visual" aria-label="Stylized custom PC tower">
          <div class="tower-shell">
            <div class="tower-glass">
              <span class="fan fan-one"></span>
              <span class="fan fan-two"></span>
              <span class="gpu-line"></span>
              <span class="cable-arc"></span>
            </div>
          </div>
          <div class="hero-spec-strip">
            <span>Builds</span>
            <strong>Gaming / Work / School</strong>
          </div>
        </div>
      </section>

      <section class="purpose-section" aria-labelledby="purpose-title">
        <div>
          <h2 id="purpose-title">Built around your budget, games, and workspace.</h2>
          <p>OsmoBuilds turns a rough idea, PCPartPicker list, or target budget into a finished custom PC. Send the details, get a reviewed quote, then tune parts before anything is built.</p>
        </div>
        <a class="instagram-panel" href="${instagramUrl}" target="_blank" rel="noreferrer">
          <span>Follow the build log</span>
          <strong>@osmobuilds</strong>
          <small>Past builds, current projects, and finished setups on Instagram.</small>
        </a>
      </section>

      <section class="past-builds-section" id="past-builds" aria-labelledby="past-builds-title">
        <div class="stacked-section-header">
          <h2 id="past-builds-title">Past builds from Instagram</h2>
        </div>
        <div class="build-showcase-grid" id="instagram-feed" aria-live="polite" aria-busy="true">
          <article class="build-card instagram-feed-status">
            <span class="spinner" aria-hidden="true"></span>
            <p>Loading recent builds...</p>
          </article>
        </div>
      </section>

      <section class="request-intro" aria-labelledby="request-intro-title">
        <h2 id="request-intro-title">Start with whatever you have.</h2>
        <p>A budget, a game list, a PCPartPicker link, or just a vibe is enough to begin.</p>
      </section>

      <div class="page-wrapper" id="build-request">
        <form id="build-form" novalidate>

        <!-- Section: Your Info -->
        <section class="form-section" aria-labelledby="section-info">
          <div class="section-header">
            <span class="section-icon">${icons.user}</span>
            <h2 class="section-title" id="section-info">Your Information</h2>
          </div>

          <div class="field-group">
            <label class="field-label" for="field-name">
              Name <span class="required">*</span>
            </label>
            <input class="input" type="text" id="field-name" placeholder="Your full name" autocomplete="name" required />
          </div>

          <div class="field-group">
            <label class="field-label" for="field-contact">
              Phone Number / Email <span class="required">*</span>
            </label>
            <input class="input" type="text" id="field-contact" placeholder="Your phone number or email" autocomplete="email tel" required />
            <span class="field-hint">Choose whichever you prefer for communication</span>
          </div>

          <div class="field-group">
            <label class="field-label" for="field-budget">
              Budget
            </label>
            <input class="input" type="text" id="field-budget" placeholder="e.g. $1,200" />
          </div>
        </section>

        <div class="section-divider"></div>

        <!-- Section: PC Configuration -->
        <section class="form-section" aria-labelledby="section-parts">
          <div class="section-header">
            <span class="section-icon">${icons.cpu}</span>
            <h2 class="section-title" id="section-parts">PCPartPicker List</h2>
          </div>

          <div class="pcpartpicker-list-panel">
            <div class="field-group">
              <label class="field-label" for="field-pcpartpicker-url">
                PCPartPicker List Link
              </label>
              <input
                class="input"
                type="url"
                id="field-pcpartpicker-url"
                placeholder="https://pcpartpicker.com/list/..."
                autocomplete="url"
              />
              <span class="field-hint">Optional. Share a public list URL if you already have one.</span>
            </div>

            <div class="field-group">
              <label class="field-label" for="field-pcpartpicker-notes">
                Paste list or component notes
              </label>
              <textarea
                class="textarea textarea-tall"
                id="field-pcpartpicker-notes"
                placeholder="Optional: paste your PCPartPicker parts list, list rough components, or add any swaps you are considering..."
              ></textarea>
            </div>
          </div>
        </section>

        <div class="section-divider"></div>

        <!-- Section: Build Preferences -->
        <section class="form-section" aria-labelledby="section-prefs">
          <div class="section-header">
            <span class="section-icon">${icons.settings}</span>
            <h2 class="section-title" id="section-prefs">Build Preferences</h2>
          </div>

          <div class="field-group">
            <label class="field-label">
              What are you going to use this PC for? <span class="required">*</span>
            </label>
            <div class="checkbox-group" id="use-case-group">
              <label class="checkbox-label">
                <input type="checkbox" value="Gaming" />
                <span class="checkbox-text">Gaming</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" value="General Use" />
                <span class="checkbox-text">General Use</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" value="3D Rendering" />
                <span class="checkbox-text">3D Rendering</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" value="Streaming" />
                <span class="checkbox-text">Streaming</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" value="Schoolwork" />
                <span class="checkbox-text">Schoolwork</span>
              </label>
              <label class="checkbox-label">
                <input type="checkbox" value="Other" />
                <div class="other-input-wrapper">
                  <span class="checkbox-text">Other:</span>
                  <input class="other-input" type="text" id="use-case-other" placeholder="Specify…" aria-label="Other use case" />
                </div>
              </label>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">
              Operating System <span class="required">*</span>
            </label>
            <div class="radio-group" id="os-group">
              <label class="radio-label">
                <input type="radio" name="os" value="Windows 11" />
                <span class="radio-text">Windows 11</span>
              </label>
              <label class="radio-label">
                <input type="radio" name="os" value="Linux Distro" />
                <span class="radio-text">Linux Distro (Arch, Bazzite, etc)</span>
              </label>
              <label class="radio-label">
                <input type="radio" name="os" value="Other" />
                <div class="other-input-wrapper">
                  <span class="radio-text">Other:</span>
                  <input class="other-input" type="text" id="os-other" placeholder="Specify…" aria-label="Other operating system" />
                </div>
              </label>
            </div>
          </div>

          <div class="field-group" id="linux-distro-group" style="display: none;">
            <label class="field-label" for="field-linux-distro">
              If you chose Linux, which distro?
            </label>
            <input class="input" type="text" id="field-linux-distro" placeholder="e.g. Arch, Ubuntu, Bazzite…" />
          </div>

          <div class="field-group">
            <label class="field-label">
              Is RGB preferred?
            </label>
            <div class="radio-group" id="rgb-group">
              <label class="radio-label">
                <input type="radio" name="rgb" value="Yes" />
                <span class="radio-text">Yes</span>
              </label>
              <label class="radio-label">
                <input type="radio" name="rgb" value="No" />
                <span class="radio-text">No</span>
              </label>
            </div>
          </div>

          <div class="field-group">
            <label class="field-label">
              Do you want a white or black case?
            </label>
            <div class="radio-group" id="case-color-group">
              <label class="radio-label">
                <input type="radio" name="caseColor" value="White" />
                <span class="radio-text">White</span>
              </label>
              <label class="radio-label">
                <input type="radio" name="caseColor" value="Black" />
                <span class="radio-text">Black</span>
              </label>
            </div>
          </div>
        </section>

        <div class="section-divider"></div>

        <!-- Section: Additional Info -->
        <section class="form-section" aria-labelledby="section-extra">
          <div class="section-header">
            <span class="section-icon">${icons.message}</span>
            <h2 class="section-title" id="section-extra">Additional Details</h2>
          </div>

          <div class="field-group">
            <label class="field-label" for="field-special">
              Special Requests
            </label>
            <textarea class="textarea" id="field-special" placeholder="Any specific requirements, color schemes, cable management preferences…"></textarea>
          </div>

          <div class="field-group">
            <label class="field-label" for="field-questions">
              Any more Questions?
            </label>
            <textarea class="textarea" id="field-questions" placeholder="Ask us anything about the build process…"></textarea>
          </div>

          <div class="field-group">
            <label class="field-label">
              How did you hear about me?
            </label>
            <div class="radio-group" id="how-heard-group">
              <label class="radio-label">
                <input type="radio" name="howHeard" value="Facebook Marketplace" />
                <span class="radio-text">Facebook Marketplace</span>
              </label>
              <label class="radio-label">
                <input type="radio" name="howHeard" value="Word of Mouth" />
                <span class="radio-text">Word of Mouth</span>
              </label>
              <label class="radio-label">
                <input type="radio" name="howHeard" value="Other" />
                <div class="other-input-wrapper">
                  <span class="radio-text">Other:</span>
                  <input class="other-input" type="text" id="how-heard-other" placeholder="Specify…" aria-label="Other source" />
                </div>
              </label>
            </div>
          </div>
        </section>

        <!-- Submit -->
        <div class="submit-section">
          <button type="submit" class="submit-btn" id="submit-btn">
            <span class="btn-icon">${icons.send}</span>
            Submit Build Request
          </button>
        </div>
        </form>
      </div>
    </main>

    <footer class="site-footer" id="contact">
      <p>&copy; ${new Date().getFullYear()} OsmoBuilds. All rights reserved.</p>
      <div class="footer-contact" aria-label="Contact information">
        <a href="mailto:${contactEmail}">${contactEmail}</a>
        <a href="${contactPhoneHref}">${contactPhone}</a>
        <a href="${instagramUrl}" target="_blank" rel="noreferrer">@osmobuilds on Instagram</a>
      </div>
    </footer>
  `;

  bindEvents();
  setupScrollAnimations();
  void loadInstagramFeed();
}

async function loadInstagramFeed(): Promise<void> {
  const feed = document.getElementById('instagram-feed');
  if (!feed) return;

  try {
    const response = await fetch('/api/instagram', { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Instagram feed request failed');

    const payload = await response.json() as { posts?: InstagramPost[] };
    const posts = Array.isArray(payload.posts) ? payload.posts : [];

    if (posts.length === 0) {
      renderInstagramFeedStatus(feed, 'No Instagram builds are available yet.');
      return;
    }

    feed.replaceChildren(...posts.map(createInstagramCard));
    feed.setAttribute('aria-busy', 'false');
  } catch (error) {
    console.error('Failed to load Instagram feed:', error);
    renderInstagramFeedStatus(feed, 'Recent builds could not be loaded right now.');
  }
}

function renderInstagramFeedStatus(feed: HTMLElement, message: string): void {
  const status = document.createElement('article');
  status.className = 'build-card instagram-feed-status';

  const text = document.createElement('p');
  text.textContent = message;
  status.appendChild(text);

  feed.replaceChildren(status);
  feed.setAttribute('aria-busy', 'false');
}

function createInstagramCard(post: InstagramPost, index: number): HTMLElement {
  const card = document.createElement(post.permalink ? 'a' : 'article');
  card.className = `build-card build-card-${index % 2 === 0 ? 'blue' : 'platinum'}`;

  if (post.permalink) {
    const linkCard = card as HTMLAnchorElement;
    linkCard.href = post.permalink;
    linkCard.target = '_blank';
    linkCard.rel = 'noreferrer';
    linkCard.setAttribute('aria-label', `Open ${formatInstagramDate(post.timestamp)} OsmoBuilds post on Instagram`);
  }

  const mediaShell = document.createElement('div');
  mediaShell.className = 'instagram-media-shell';

  if (post.mediaType === 'VIDEO' && post.mediaUrl) {
    const videoPreview = document.createElement('video');
    videoPreview.playsInline = true;
    videoPreview.preload = 'metadata';
    videoPreview.poster = post.previewUrl;
    videoPreview.src = post.mediaUrl;
    videoPreview.setAttribute('aria-hidden', 'true');
    mediaShell.appendChild(videoPreview);
  } else {
    const image = document.createElement('img');
    image.src = post.previewUrl;
    image.alt = post.caption || 'Custom PC built by OsmoBuilds';
    image.loading = index < 2 ? 'eager' : 'lazy';
    image.decoding = 'async';
    mediaShell.appendChild(image);
  }

  const copy = document.createElement('div');
  copy.className = 'build-card-copy';

  const tag = document.createElement('span');
  tag.textContent = post.mediaType === 'VIDEO' ? 'Reel' : post.mediaType === 'CAROUSEL_ALBUM' ? 'Build gallery' : 'Build photo';

  const title = document.createElement('h3');
  title.textContent = formatInstagramDate(post.timestamp);

  const caption = document.createElement('p');
  caption.textContent = post.caption || 'A recent custom PC from OsmoBuilds.';

  copy.append(tag, title, caption);
  card.append(mediaShell, copy);
  return card;
}

function formatInstagramDate(timestamp: string): string {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) return 'Recent OsmoBuilds project';

  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function setupScrollAnimations(): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion || !('IntersectionObserver' in window)) return;

  const revealTargets = Array.from(document.querySelectorAll<HTMLElement>([
    '.purpose-section',
    '.instagram-panel',
    '.past-builds-section .stacked-section-header',
    '.build-card',
    '.request-intro',
    '.form-section',
    '.pcpartpicker-list-panel',
    '.submit-section',
  ].join(',')));

  if (revealTargets.length === 0) return;

  revealTargets.forEach((target, index) => {
    target.classList.add('reveal-on-scroll');
    target.style.setProperty('--reveal-delay', `${Math.min((index % 4) * 45, 135)}ms`);
  });

  document.documentElement.classList.add('motion-ready');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const target = entry.target as HTMLElement;
      const revealDelay = Number.parseFloat(target.style.getPropertyValue('--reveal-delay')) || 0;

      target.classList.add('is-visible');
      window.setTimeout(() => {
        target.style.removeProperty('--reveal-delay');
      }, 320 + revealDelay);

      observer.unobserve(target);
    });
  }, {
    rootMargin: '0px 0px -8% 0px',
    threshold: 0.14,
  });

  revealTargets.forEach(target => observer.observe(target));
}

function bindEvents(): void {
  const form = document.getElementById('build-form') as HTMLFormElement;

  bindInput('field-name', v => { state.name = v; });
  bindInput('field-contact', v => { state.contact = v; });
  bindInput('field-budget', v => { state.budget = v; });
  bindInput('field-pcpartpicker-url', v => { state.pcPartPickerListUrl = v; });
  bindInput('field-pcpartpicker-notes', v => { state.pcPartPickerListNotes = v; });
  bindInput('field-special', v => { state.specialRequests = v; });
  bindInput('field-questions', v => { state.questions = v; });
  bindInput('field-linux-distro', v => { state.linuxDistro = v; });
  bindInput('use-case-other', v => { state.useCaseOther = v; });
  bindInput('os-other', v => { state.osOther = v; });
  bindInput('how-heard-other', v => { state.howHeardOther = v; });

  const useCaseGroup = document.getElementById('use-case-group')!;
  useCaseGroup.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const checked = useCaseGroup.querySelectorAll<HTMLInputElement>('input[type="checkbox"]:checked');
      state.useCases = Array.from(checked).map(c => c.value);
    });
  });

  document.querySelectorAll<HTMLInputElement>('input[name="os"]').forEach(radio => {
    radio.addEventListener('change', () => {
      state.os = radio.value;
      const linuxGroup = document.getElementById('linux-distro-group')!;
      linuxGroup.style.display = radio.value === 'Linux Distro' ? '' : 'none';
    });
  });

  document.querySelectorAll<HTMLInputElement>('input[name="rgb"]').forEach(radio => {
    radio.addEventListener('change', () => { state.rgbPreferred = radio.value; });
  });

  document.querySelectorAll<HTMLInputElement>('input[name="caseColor"]').forEach(radio => {
    radio.addEventListener('change', () => { state.caseColor = radio.value; });
  });

  document.querySelectorAll<HTMLInputElement>('input[name="howHeard"]').forEach(radio => {
    radio.addEventListener('change', () => { state.howHeard = radio.value; });
  });

  form.addEventListener('submit', handleSubmit);
}

function bindInput(id: string, setter: (val: string) => void): void {
  const el = document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null;
  if (el) {
    el.addEventListener('input', () => setter(el.value));
  }
}

function validateForm(): string[] {
  const errors: string[] = [];

  if (!state.name.trim()) errors.push('Name is required');
  if (!state.contact.trim()) errors.push('Phone number or email is required');
  if (state.useCases.length === 0) errors.push('Please select at least one use case');
  if (!state.os) errors.push('Please select an operating system');

  return errors;
}

function showFieldError(fieldId: string, message: string): void {
  const field = document.getElementById(fieldId);
  if (!field) return;

  field.classList.add('has-error');

  const existing = field.parentElement?.querySelector('.field-error');
  if (existing) existing.remove();

  const errorEl = document.createElement('div');
  errorEl.className = 'field-error';
  errorEl.innerHTML = `<span class="field-error-icon">${icons.alert}</span> ${message}`;
  field.parentElement?.appendChild(errorEl);
}

function clearErrors(): void {
  document.querySelectorAll('.has-error').forEach(el => el.classList.remove('has-error'));
  document.querySelectorAll('.field-error').forEach(el => el.remove());
}

function buildEmailBody(): string {
  const useCases = state.useCases.map(u => u === 'Other' ? `Other: ${state.useCaseOther}` : u).join(', ');
  const os = state.os === 'Other' ? `Other: ${state.osOther}` : state.os;
  const howHeard = state.howHeard === 'Other' ? `Other: ${state.howHeardOther}` : state.howHeard;

  let body = `NEW PC BUILD REQUEST\n`;
  body += `${'='.repeat(40)}\n\n`;
  body += `CUSTOMER INFORMATION\n`;
  body += `${'─'.repeat(30)}\n`;
  body += `Name: ${state.name}\n`;
  body += `Contact: ${state.contact}\n`;
  if (state.budget) body += `Budget: ${state.budget}\n`;
  body += `\n`;

  if (state.pcPartPickerListUrl || state.pcPartPickerListNotes) {
    body += `PCPARTPICKER LIST\n`;
    body += `${'─'.repeat(30)}\n`;
    if (state.pcPartPickerListUrl) {
      body += `List Link: ${state.pcPartPickerListUrl}\n`;
    }
    if (state.pcPartPickerListNotes) {
      body += `\nPasted List / Notes:\n${state.pcPartPickerListNotes}\n`;
    }
    body += `\n`;
  }

  if (state.budget) {
    body += `QUOTE NOTE\n`;
    body += `${'─'.repeat(30)}\n`;
    body += `Please verify current prices and keep the final quote near the listed budget when possible.\n`;
    body += `\n`;
  }

  body += `BUILD PREFERENCES\n`;
  body += `${'─'.repeat(30)}\n`;
  body += `Use Cases: ${useCases}\n`;
  body += `Operating System: ${os}\n`;
  if (state.linuxDistro) body += `Linux Distro: ${state.linuxDistro}\n`;
  if (state.rgbPreferred) body += `RGB Preferred: ${state.rgbPreferred}\n`;
  if (state.caseColor) body += `Case Color: ${state.caseColor}\n`;
  body += `\n`;

  if (state.specialRequests) {
    body += `SPECIAL REQUESTS\n`;
    body += `${'─'.repeat(30)}\n`;
    body += `${state.specialRequests}\n\n`;
  }

  if (state.questions) {
    body += `QUESTIONS\n`;
    body += `${'─'.repeat(30)}\n`;
    body += `${state.questions}\n\n`;
  }

  if (howHeard) {
    body += `HOW THEY HEARD ABOUT US\n`;
    body += `${'─'.repeat(30)}\n`;
    body += `${howHeard}\n`;
  }

  return body;
}

function buildRequestPayload(): Record<string, unknown> {
  const formData = {
    name: state.name,
    contact: state.contact,
    budget: state.budget || null,
    pcPartPickerListUrl: state.pcPartPickerListUrl || null,
    pcPartPickerListNotes: state.pcPartPickerListNotes || null,
    useCases: state.useCases,
    useCaseOther: state.useCaseOther || null,
    os: state.os,
    osOther: state.osOther || null,
    linuxDistro: state.linuxDistro || null,
    rgbPreferred: state.rgbPreferred || null,
    caseColor: state.caseColor || null,
    specialRequests: state.specialRequests || null,
    questions: state.questions || null,
    howHeard: state.howHeard || null,
    howHeardOther: state.howHeardOther || null,
    emailBody: buildEmailBody(),
  };

  return {
    customer_name: state.name.trim(),
    contact: state.contact.trim(),
    budget: state.budget.trim() || null,
    pcpartpicker_list_url: state.pcPartPickerListUrl.trim() || null,
    pcpartpicker_list_notes: state.pcPartPickerListNotes.trim() || null,
    form_data: formData,
  };
}

async function submitBuildRequest(): Promise<void> {
  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error('Supabase environment variables are missing');
  }

  const res = await fetch(`${supabaseUrl}/rest/v1/build_requests`, {
    method: 'POST',
    headers: {
      apikey: supabasePublishableKey,
      Authorization: `Bearer ${supabasePublishableKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify(buildRequestPayload()),
  });

  if (!res.ok) {
    const message = await res.text();
    throw new Error(message || 'Failed to submit build request');
  }
}

async function handleSubmit(e: Event): Promise<void> {
  e.preventDefault();
  if (isSubmitting) return;

  clearErrors();

  const errors = validateForm();
  if (errors.length > 0) {
    if (!state.name.trim()) showFieldError('field-name', 'Name is required');
    if (!state.contact.trim()) showFieldError('field-contact', 'Phone number or email is required');

    showToast('error', 'Please fix the errors', errors.join('. '));
    return;
  }

  isSubmitting = true;
  const btn = document.getElementById('submit-btn') as HTMLButtonElement;
  btn.disabled = true;
  btn.innerHTML = `<span class="spinner"></span> Sending…`;

  try {
    await submitBuildRequest();

    showToast('success', 'Build request submitted!', 'Your request was saved. I will review the details and follow up with a quote.');
  } catch (err) {
    console.error('Failed to submit build request:', err);
    showToast('error', 'Submission failed', `Please try again or contact ${contactEmail} / ${contactPhone} directly.`);
  } finally {
    isSubmitting = false;
    btn.disabled = false;
    btn.innerHTML = `<span class="btn-icon">${icons.send}</span> Submit Build Request`;
  }
}

function showToast(type: 'success' | 'error', title: string, message: string): void {
  document.querySelectorAll('.toast').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <div class="toast-content">
      <span class="toast-icon">${type === 'success' ? icons.check : icons.alert}</span>
      <div>
        <div class="toast-message">${title}</div>
        <div class="toast-sub">${message}</div>
      </div>
    </div>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add('is-exiting');
    setTimeout(() => toast.remove(), 180);
  }, 6000);
}

function init(): void {
  render();
}

init();
