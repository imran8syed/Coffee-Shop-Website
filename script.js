
// Smooth Scrolling for Navigation Links

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
  
      document.querySelector(this.getAttribute('href')).scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
  
// Form Validation for Contact Form

  const contactForm = document.querySelector('.contact-form');
  const submitButton = contactForm.querySelector('.submit-button');
  
  contactForm.addEventListener('submit', function (e) {
    const name = contactForm.querySelector('input[type="text"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const message = contactForm.querySelector('textarea').value;
  
// Simple Validation Check

    if (!name || !email || !message) {
      alert('Please fill in all fields!');
      e.preventDefault();
    } else {
      alert('Thank you for reaching out! We will get back to you soon.');
    }
  });
  
// Gallery Zoom Effect (Optional)

  const galleryImages = document.querySelectorAll('.gallery-image');
  
  galleryImages.forEach(image => {
    image.addEventListener('click', function() {
      const src = image.getAttribute('src');
      const lightbox = document.createElement('div');
      lightbox.classList.add('lightbox');
  
      document.body.appendChild(lightbox);
  
// Close the lightbox when clicked

      lightbox.addEventListener('click', () => {
        document.body.removeChild(lightbox);
      });
    });
  });
   // order effect
   
  let cart =[];
  function addToCart(itemName) {
    cart.push(itemName);
    alert('order has been added to your cart!');
    updateCartDisplay();
}
function updateCartDisplay() {
    const cartList = document.getElementById("cart-list");
    cartList.innerHTML = ""; // Clear previous list
    cart.forEach((item) => {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        cartList.appendChild(listItem);
    });
}
