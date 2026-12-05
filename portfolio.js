const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let themePreference;
try {
  const storedTheme = localStorage.getItem('portfolio-theme');
  if (storedTheme === 'dark' || storedTheme === 'light') themePreference = storedTheme;
} catch {}

function applyTheme() {
  const dark = (themePreference ?? (systemTheme.matches ? 'dark' : 'light')) === 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  themeToggle.setAttribute('aria-pressed', String(dark));
}
applyTheme();
themeToggle.hidden = false;
systemTheme.addEventListener('change', applyTheme);
themeToggle.addEventListener('click', () => {
  themePreference = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('portfolio-theme', themePreference); } catch {}
  applyTheme();
});

const preview = document.getElementById('project-preview');
if (typeof preview.showModal === 'function') {
  const previewImage = preview.querySelector('img');
  const caption = preview.querySelector('figcaption');
  preview.querySelector('.preview-close').addEventListener('click', () => preview.close());

  for (const image of document.querySelectorAll('.gallery-block img')) {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'preview-trigger';
    trigger.setAttribute('aria-label', 'Enlarge ' + image.alt);
    image.before(trigger);
    trigger.append(image);
    trigger.addEventListener('click', () => {
      previewImage.src = image.currentSrc || image.src;
      caption.textContent = image.alt;
      preview.showModal();
    });
  }
}


const skills = document.getElementById('skills');
const motionToggle = skills.querySelector('.skills-motion-toggle');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let skillsPaused = false;

for (const track of skills.querySelectorAll('.marquee-track')) {
  const group = document.createElement('div');
  group.className = 'marquee-group';
  group.append(...track.children);
  const duplicate = group.cloneNode(true);
  duplicate.setAttribute('aria-hidden', 'true');
  track.append(group, duplicate);
}

function updateSkillsMotion() {
  motionToggle.hidden = reducedMotion.matches;
  skills.classList.toggle('skills-motion-ready', !reducedMotion.matches);
  skills.classList.toggle('skills-motion-paused', skillsPaused);
  motionToggle.textContent = skillsPaused ? 'Resume tools animation' : 'Pause tools animation';
}

motionToggle.addEventListener('click', () => {
  skillsPaused = !skillsPaused;
  updateSkillsMotion();
});
reducedMotion.addEventListener('change', updateSkillsMotion);
updateSkillsMotion();
