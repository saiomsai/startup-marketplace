/* Minimal JS for interactions: mobile nav, smooth scroll, copy link, toast, simple form handling */
document.addEventListener('DOMContentLoaded', () => {
  // set year
  document.getElementById('year').textContent = new Date().getFullYear();

  // smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // mobile nav toggle (simple)
  const navToggle = document.getElementById('nav-toggle');
  navToggle?.addEventListener('click', () => {
    const nav = document.querySelector('.nav');
    if (nav.style.display === 'flex') nav.style.display = 'none';
    else nav.style.display = 'flex';
  });

  // CTA open "List" -> scroll to contact and prefill role
  const heroList = document.getElementById('hero-list');
  const btnList = document.getElementById('btn-list');
  [heroList, btnList].forEach(btn => {
    btn?.addEventListener('click', () => {
      document.querySelector('#role').value = 'Seller';
      document.querySelector('#contact').scrollIntoView({behavior:'smooth'});
      // focus name field
      setTimeout(()=>document.getElementById('name').focus(),600);
    });
  });

  // copy link buttons
  document.querySelectorAll('[data-copy]').forEach(b => {
    b.addEventListener('click', async () => {
      const url = b.getAttribute('data-copy');
      try{
        await navigator.clipboard.writeText(url);
        showToast('Link copied to clipboard');
      }catch(e){
        showToast('Copied (fallback): ' + url);
      }
    })
  });

  // whatsapp quick message
  document.getElementById('btn-whatsapp')?.addEventListener('click', () => {
    const name = encodeURIComponent(document.getElementById('name').value || 'Hello');
    const phone = '919999999999'; // replace with your number
    const text = encodeURIComponent(`${name} is interested in listings. Please connect.`);
    window.open(`https://wa.me/${phone}?text=${text}`, '_blank');
  });

  // simple toast
  window.showToast = (msg) => {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.style.transform = 'translateY(0)';
    t.style.opacity = '1';
    setTimeout(()=>{ t.style.transform='translateY(120%)'; t.style.opacity='0'; }, 3000);
  }

  // basic client-side validation and submit fallback
  window.handleForm = (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const role = document.getElementById('role').value;
    if (!name || !email || !phone) {
      showToast('Please fill name, email and phone.');
      return false;
    }

    // If you set up a Google Form action, the form will submit to that URL.
    // If not, we'll fallback to opening the mail client with prefilled content:
    const form = document.getElementById('contactForm');
    if (form.action.includes('docs.google.com')) {
      // submit to Google Form
      form.submit();
      showToast('Submitting — thank you!');
      return true;
    } else {
      // fallback mailto
      const subject = encodeURIComponent(`Marketplace inquiry (${role})`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nRole: ${role}\n\nMessage:\n${document.getElementById('message').value || '-'}`);
      window.location.href = `mailto:hello@marketbridge.example?subject=${subject}&body=${body}`;
      return false;
    }
  };
  // Save startup from form to localStorage
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("startupForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const description = document.getElementById("description").value.trim();
      const price = document.getElementById("price").value;
      const location = document.getElementById("location").value.trim();

      if (!name || !description || !price || !location) {
        alert("All fields are required.");
        return;
      }

      const startup = { name, description, price, location };
      let listings = JSON.parse(localStorage.getItem("listings")) || [];
      listings.push(startup);
      localStorage.setItem("listings", JSON.stringify(listings));
      alert("Startup submitted successfully!");
      form.reset();
    });
  }

  // Display listings on listings.html
  const listingsContainer = document.getElementById("listings-container");
  if (listingsContainer) {
    let listings = JSON.parse(localStorage.getItem("listings")) || [];
    if (listings.length === 0) {
      listingsContainer.innerHTML += "<p>No listings found.</p>";
    } else {
      listings.forEach(({ name, description, price, location }) => {
        listingsContainer.innerHTML += `
          <div class="card">
            <h3>${name}</h3>
            <p>${description}</p>
            <p><strong>Location:</strong> ${location}</p>
            <p><strong>Price:</strong> ₹${price}</p>
          </div>
        `;
      });
    }
  }
});

});
