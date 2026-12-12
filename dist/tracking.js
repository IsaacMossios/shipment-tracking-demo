const copyButton = document.querySelector('#copy-number');
const number = document.querySelector('#tracking-number');
const feedback = document.querySelector('#feedback');
const historyList = document.querySelector('#events');
const sortOrder = document.querySelector('#order');
const events = Array.from(historyList.children);
let hideFeedback;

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
