const copyButton = document.querySelector('#copy-number');
const number = document.querySelector('#tracking-number');
const feedback = document.querySelector('#feedback');
const historyList = document.querySelector('#events');
const sortOrder = document.querySelector('#order');
const events = Array.from(historyList.children);
let hideFeedback;

// Only the published example is available. Do not show its status for another ID.
const ids = new URLSearchParams(location.search).getAll('t');
if (ids.length && (ids.length !== 1 || ids[0] !== number.textContent)) {
  const header = document.createElement('div');
  header.className = 'headline';
  const title = document.createElement('h1');
  title.textContent = 'Tracking number not found';
  header.append(title);
  const message = document.createElement('p');
  message.textContent = 'This number does not match the fictional shipment. ';
  const example = document.createElement('a');
  example.href = '?t=' + encodeURIComponent(number.textContent);
  example.textContent = 'View the simulation';
  message.append(example);
  document.querySelector('main').replaceChildren(header, message);
}

function notify(message) {
  clearTimeout(hideFeedback);
  feedback.textContent = message;
  feedback.classList.add('visible');
  hideFeedback = setTimeout(() => {
    feedback.classList.remove('visible');
    copyButton.querySelector('use').setAttribute('href', '#copy');
  }, 2300);
}

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(number.textContent);
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(number);
    selection.removeAllRanges();
    selection.addRange(range);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch {}
    if (!copied) {
      notify('Tracking number selected. Choose Copy.');
      return;
    }
    selection.removeAllRanges();
  }
  copyButton.querySelector('use').setAttribute('href', '#check');
  notify('Tracking number copied');
});

function sortHistory() {
  historyList.replaceChildren(...(sortOrder.value === 'asc' ? [...events].reverse() : events));
}
sortOrder.addEventListener('change', sortHistory);
window.addEventListener('pageshow', sortHistory);

// Keep a single source for the UTF-8 message and its hexadecimal form.
const notice = document.querySelector('#notice');
const hex = document.querySelector('#hex-notice');
const bytes = new TextEncoder().encode(notice.textContent);
hex.textContent = Array.from(bytes, byte => byte.toString(16).padStart(2, '0'))
  .join('').toUpperCase().match(/.{1,8}/g).join(' ');
