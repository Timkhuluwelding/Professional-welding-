document.addEventListener('DOMContentLoaded',()=>{
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  const form = document.getElementById('contact-form');
  form && form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const message = form.message.value.trim();
    if(!name || !message){
      alert('Please fill in required fields.');
      return;
    }
    // As there is no backend, open mailto as fallback
    const subject = encodeURIComponent('Website enquiry from ' + name);
    const body = encodeURIComponent(message + '\n\nFrom: ' + (form.email.value || ''));
    window.location.href = `mailto:info@timkhuluwelding.co.za?subject=${subject}&body=${body}`;
  });

  const toggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  toggle && toggle.addEventListener('click',()=>{
    const expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    if(navLinks) navLinks.style.display = expanded ? 'none' : 'flex';
  });
});

function whatsapp(){
  const phone = '+27810000000'; // update with real number
  const text = encodeURIComponent('Hello! I would like a quote for welding services.');
  const url = `https://wa.me/${phone.replace(/\D/g,'')}?text=${text}`;
  window.open(url, '_blank');
}