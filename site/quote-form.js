const form = document.querySelector('.quote-form');
const statusMessage = document.querySelector('#quote-status');
const submit = form.querySelector('button[type="submit"]');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submit.disabled) return;

  submit.disabled = true;
  statusMessage.textContent = 'Sending your request…';

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      body: new URLSearchParams(new FormData(form)),
    });
    const { message } = await response.json();
    statusMessage.textContent = message;
    if (response.ok) form.reset();
  } catch {
    statusMessage.textContent = 'We couldn’t send your request. Please try again or call 479-263-4706.';
  } finally {
    submit.disabled = false;
  }
});

submit.disabled = false;
