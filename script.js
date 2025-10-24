
// Elements
const refundBtn = document.getElementById('refundBtn');
const modal = document.getElementById('modal');
const closeBtn = document.getElementById('closeBtn');
const sendBtn = document.getElementById('sendBtn');
const refundMessage = document.getElementById('refundMessage');
const status = document.getElementById('status');

refundBtn.addEventListener('click', () => {
  modal.setAttribute('aria-hidden', 'false');
  refundMessage.focus();
});

closeBtn.addEventListener('click', () => {
  modal.setAttribute('aria-hidden', 'true');
  status.textContent = '';
  refundMessage.value = '';
});

// Send action: show success and open WhatsApp with message
sendBtn.addEventListener('click', () => {
  const text = refundMessage.value.trim();
  if(!text){
    status.textContent = 'Please type your refund message first.';
    status.style.color = '#ffb3b3';
    return;
  }
  // Show immediate success
  status.style.color = '#7ef3a6';
  status.textContent = 'Message sent successfully! Opening WhatsApp...';
  // Encode and open WhatsApp chat to the provided number with message
  const phone = '917878622242'; // same number used earlier
  const encoded = encodeURIComponent(text);
  const waURL = `https://wa.me/${phone}?text=${encoded}`;
  // open in new tab
  window.open(waURL, '_blank');
  // close modal after short delay
  setTimeout(()=>{
    modal.setAttribute('aria-hidden','true');
    refundMessage.value = '';
    status.textContent = '';
  },900);
});

// Close modal when clicking outside content
modal.addEventListener('click', (e) => {
  if(e.target === modal){
    modal.setAttribute('aria-hidden','true');
    refundMessage.value = '';
    status.textContent = '';
  }
});
