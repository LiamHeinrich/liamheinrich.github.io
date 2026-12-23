(() => {
  const form = document.querySelector('#booking-form');
  if (!form) return;
  const session = form.elements.session;
  const flexible = form.elements.flexible;
  const date = form.elements.date;
  const status = document.querySelector('#form-status');
  const submit = form.querySelector('button[type="submit"]');
  const syncDate = () => { date.disabled = flexible.checked; if (flexible.checked) date.value = ''; };
  const requested = new URLSearchParams(location.search).get('session');
  if (requested && [...session.options].some(option => option.value === requested)) session.value = requested;
  const now = new Date();
  date.min = [now.getFullYear(), String(now.getMonth()+1).padStart(2,'0'), String(now.getDate()).padStart(2,'0')].join('-');
  flexible.addEventListener('change', syncDate);
  syncDate();
  if (!window.fetch || !window.FormData) return;
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || !form.reportValidity()) return;
    const payload = new FormData(form);
    payload.delete('_next');
    submit.disabled = true;
    submit.textContent = 'Sending…';
    status.dataset.state = 'pending';
    status.textContent = 'Sending your inquiry…';
    try {
      const response = await fetch(form.action, {method:'POST', body:payload, headers:{Accept:'application/json'}});
      if (!response.ok) throw new Error('Submission failed');
      form.reset();
      syncDate();
      status.dataset.state = 'success';
      status.textContent = 'Thank you! Your inquiry was sent. I’ll be in touch soon.';
      if (typeof window.gtag === 'function') window.gtag('event','generate_lead');
    } catch (error) {
      status.dataset.state = 'error';
      status.textContent = 'Your inquiry could not be sent. Please try again, or email me directly at lheinrich34@gmail.com.';
    } finally {
      submit.disabled = false;
      submit.textContent = 'Send Inquiry';
    }
  });
})();
