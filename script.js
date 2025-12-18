// Hamburger toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Fade-in on scroll
const fadeElements = document.querySelectorAll('.fade-in');

const afadeOption = {
  threshold: 0.2,
  rootMargin: "0px 0px -50px 0px"
};

const fadeObserver = new IntersectionObserver(function(entries, appearOnScroll){
  entries.forEach(entry => {
    if(!entry.isIntersecting){
      return;
    } else {
      entry.target.classList.add('appear');
      appearOnScroll.unobserve(entry.target);
    }
  });
}, appearOptions);

faders.forEach(fader => {
  appearOnScroll.observe(fader);
});

// WhatsApp & Email Dynamic Booking
const whatsappBtn = document.getElementById('whatsapp-btn');
const emailBtn = document.getElementById('email-btn');

function getSelectedServices() {
  const quantities = document.querySelectorAll('.quantity');
  let selected = [];
  quantities.forEach(q => {
    const qty = parseInt(q.value);
    if (qty > 0) {
      selected.push({
        name: q.dataset.service,
        quantity: qty,
        price: q.dataset.price
      });
    }
  });
  return selected;
}

function generateBookingMessage() {
  const services = getSelectedServices();
  if (services.length === 0) {
    alert("Please select at least one class!");
    return null;
  }
  let message = "Hello, I want to book the following classes:\n";
  let total = 0;
  services.forEach(s => {
    message += `- ${s.name}: ${s.quantity} session(s) (₹${s.price} each)\n`;
    total += s.quantity * s.price;
  });
  message += `Total: ₹${total}`;
  return encodeURIComponent(message);
}

// WhatsApp Button
if(whatsappBtn){
  whatsappBtn.addEventListener('click', () => {
    const message = generateBookingMessage();
    if(message){
      const url = `https://wa.me/919958792286?text=${message}`;
      window.open(url, '_blank');
    }
  });
}

// Email Button
if(emailBtn){
  emailBtn.addEventListener('click', () => {
    const message = generateBookingMessage();
    if(message){
      const mailtoLink = `mailto:animesansaryt@gmail.com?subject=Class Booking&body=${message}`;
      window.location.href = mailtoLink;
    }
  });
}


// Contact Form Submission (opens email client)
const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value;
    const email = contactForm.email.value;
    const message = contactForm.message.value;
    const mailtoLink = `mailto:animesansaryt@gmail.com?subject=Contact from ${name}&body=Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;
    window.location.href = mailtoLink;
  });
}

// Ripple effect on all buttons
document.querySelectorAll('.cta-btn').forEach(btn => {
  btn.addEventListener('click', function(e){
    const circle = document.createElement('span');
    circle.classList.add('ripple');
    this.appendChild(circle);
    const d = Math.max(this.clientWidth, this.clientHeight);
    circle.style.width = circle.style.height = d + 'px';
    circle.style.left = e.clientX - this.offsetLeft - d/2 + 'px';
    circle.style.top = e.clientY - this.offsetTop - d/2 + 'px';
    setTimeout(() => circle.remove(), 600);
  });
});

// Fade-in on scroll (already exists) - works better with added animation class
const faders = document.querySelectorAll('.fade-in');
const appearOptions = { threshold: 0.2, rootMargin: "0px 0px -50px 0px" };
const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('appear');
      observer.unobserve(entry.target);
    }
  });
}, appearOptions);
faders.forEach(fader => appearOnScroll.observe(fader));

// Ripple effect for WhatsApp & Email buttons
[document.getElementById('whatsapp-btn'), document.getElementById('email-btn')].forEach(btn => {
  btn.addEventListener('click', function(e){
    const circle = document.createElement('span');
    circle.classList.add('ripple');
    this.appendChild(circle);
    const d = Math.max(this.clientWidth, this.clientHeight);
    circle.style.width = circle.style.height = d + 'px';
    circle.style.left = e.clientX - this.offsetLeft - d/2 + 'px';
    circle.style.top = e.clientY - this.offsetTop - d/2 + 'px';
    setTimeout(() => circle.remove(), 600);
  });
});

// Ensure DOM is loaded before running
document.addEventListener("DOMContentLoaded", () => {

  const whatsappBtn = document.getElementById('whatsapp-btn');
  const emailBtn = document.getElementById('email-btn');

  function getSelectedServices() {
    const quantities = document.querySelectorAll('.quantity');
    let selected = [];
    quantities.forEach(q => {
      const qty = parseInt(q.value);
      if (qty > 0) {
        selected.push({
          name: q.dataset.service,
          quantity: qty,
          price: q.dataset.price
        });
      }
    });
    return selected;
  }

  function generateBookingMessage() {
    const services = getSelectedServices();
    if (services.length === 0) {
      alert("Please select at least one class!");
      return null;
    }
    let message = "Hello, I want to book the following classes:\n";
    let total = 0;
    services.forEach(s => {
      message += `- ${s.name}: ${s.quantity} session(s) (₹${s.price} each)\n`;
      total += s.quantity * s.price;
    });
    message += `Total: ₹${total}`;
    return encodeURIComponent(message);
  }

  // WhatsApp Button Click
  if(whatsappBtn){
    whatsappBtn.addEventListener('click', () => {
      const message = generateBookingMessage();
      if(message){
        const url = `https://wa.me/919958792286?text=${message}`;
        window.open(url, '_blank');
      }
    });
  }

  // Email Button Click
  if(emailBtn){
    emailBtn.addEventListener('click', () => {
      const message = generateBookingMessage();
      if(message){
        const mailtoLink = `mailto:animesansaryt@gmail.com?subject=Class Booking&body=${message}`;
        window.location.href = mailtoLink;
      }
    });
  }

});

document.addEventListener("DOMContentLoaded", () => {

  const whatsappBtn = document.getElementById('whatsapp-btn');
  const emailBtn = document.getElementById('email-btn');

  // Ripple effect for both buttons
  [whatsappBtn, emailBtn].forEach(btn => {
    btn.addEventListener('click', function(e){
      const circle = document.createElement('span');
      circle.classList.add('ripple');
      this.appendChild(circle);
      const d = Math.max(this.clientWidth, this.clientHeight);
      circle.style.width = circle.style.height = d + 'px';
      circle.style.left = e.clientX - this.offsetLeft - d/2 + 'px';
      circle.style.top = e.clientY - this.offsetTop - d/2 + 'px';
      setTimeout(() => circle.remove(), 600);
    });
  });

  // Get selected services from quantity inputs
  function getSelectedServices() {
    const quantities = document.querySelectorAll('.quantity');
    let selected = [];
    quantities.forEach(q => {
      const qty = parseInt(q.value);
      if (qty > 0) {
        selected.push({
          name: q.dataset.service,
          quantity: qty,
          price: q.dataset.price
        });
      }
    });
    return selected;
  }

  // Generate prefilled booking message
  function generateBookingMessage() {
    const services = getSelectedServices();
    if (services.length === 0) {
      alert("Please select at least one class!");
      return null;
    }
    let message = "Hello, I want to book the following classes:\n";
    let total = 0;
    services.forEach(s => {
      message += `- ${s.name}: ${s.quantity} session(s) (₹${s.price} each)\n`;
      total += s.quantity * s.price;
    });
    message += `Total: ₹${total}`;
    return encodeURIComponent(message);
  }

  // WhatsApp Button Click
  if(whatsappBtn){
    whatsappBtn.addEventListener('click', () => {
      const message = generateBookingMessage();
      if(message){
        const url = `https://wa.me/919958792286?text=${message}`;
        window.open(url, '_blank');
      }
    });
  }

  // Email Button Click
  if(emailBtn){
    emailBtn.addEventListener('click', () => {
      const message = generateBookingMessage();
      if(message){
        const mailtoLink = `mailto:animesansaryt@gmail.com?subject=Class Booking&body=${message}`;
        window.location.href = mailtoLink;
      }
    });
  }

});

document.addEventListener("DOMContentLoaded", () => {
  const whatsappBtn = document.getElementById('whatsapp-btn');
  const emailBtn = document.getElementById('email-btn');

  function getSelectedServices() {
    const quantities = document.querySelectorAll('.quantity');
    let selected = [];
    quantities.forEach(q => {
      const qty = parseInt(q.value);
      if (qty > 0) {
        selected.push({
          name: q.dataset.service,
          quantity: qty,
          price: q.dataset.price
        });
      }
    });
    return selected;
  }

  function generateBookingMessage() {
    const services = getSelectedServices();
    if (services.length === 0) {
      alert("Please select at least one class!");
      return null;
    }
    let message = "Hello, I want to book the following classes:\n";
    let total = 0;
    services.forEach(s => {
      message += `- ${s.name}: ${s.quantity} session(s) (₹${s.price} each)\n`;
      total += s.quantity * s.price;
    });
    message += `Total: ₹${total}`;
    return encodeURIComponent(message);
  }

  if(whatsappBtn){
    whatsappBtn.addEventListener('click', () => {
      const message = generateBookingMessage();
      if(message){
        window.open(`https://wa.me/919958792286?text=${message}`, '_blank');
      }
    });
  }

  if(emailBtn){
    emailBtn.addEventListener('click', () => {
      const message = generateBookingMessage();
      if(message){
        window.location.href = `mailto:animesansaryt@gmail.com?subject=Class Booking&body=${message}`;
      }
    });
  }
});

document.addEventListener("DOMContentLoaded", () => {

  const whatsappBtn = document.getElementById('whatsapp-btn');
  const emailBtn = document.getElementById('email-btn');

  // Check if buttons exist
  if(!whatsappBtn || !emailBtn) {
    console.error("Buttons not found! Check IDs in HTML.");
    return;
  }

  // Ripple effect for buttons
  [whatsappBtn, emailBtn].forEach(btn => {
    btn.addEventListener('click', function(e){
      const circle = document.createElement('span');
      circle.classList.add('ripple');
      this.appendChild(circle);
      const d = Math.max(this.clientWidth, this.clientHeight);
      circle.style.width = circle.style.height = d + 'px';
      circle.style.left = e.clientX - this.offsetLeft - d/2 + 'px';
      circle.style.top = e.clientY - this.offsetTop - d/2 + 'px';
      setTimeout(() => circle.remove(), 600);
    });
  });

  // Get selected services
  function getSelectedServices() {
    const quantities = document.querySelectorAll('.quantity');
    let selected = [];
    quantities.forEach(q => {
      const qty = parseInt(q.value);
      if (qty > 0) {
        selected.push({
          name: q.dataset.service,
          quantity: qty,
          price: q.dataset.price
        });
      }
    });
    return selected;
  }

  // Generate message
  function generateBookingMessage() {
    const services = getSelectedServices();
    if (services.length === 0) {
      alert("Please select at least one class!");
      return null;
    }
    let message = "Hello, I want to book the following classes:\n";
    let total = 0;
    services.forEach(s => {
      message += `- ${s.name}: ${s.quantity} session(s) (₹${s.price} each)\n`;
      total += s.quantity * s.price;
    });
    message += `Total: ₹${total}`;
    return encodeURIComponent(message);
  }

  // WhatsApp button click
  whatsappBtn.addEventListener('click', () => {
    const message = generateBookingMessage();
    if(message){
      window.open(`https://wa.me/919958792286?text=${message}`, '_blank');
    }
  });

  // Email button click
  emailBtn.addEventListener('click', () => {
    const message = generateBookingMessage();
    if(message){
      window.location.href = `mailto:animesansaryt@gmail.com?subject=Class Booking&body=${message}`;
    }
  });

});
