const params = new URLSearchParams(window.location.search);
const carKey = params.get('car');
const stored = JSON.parse(localStorage.getItem('selectedCar') || 'null');
 
const cars = {
  bmw: { name: "BMW M5 F90", price: "$50,000" },
  audi: { name: "Audi S7", price: "$45,000" },
  toyota: { name: "Toyota Land Cruiser", price: "$30,000" },
  mercedes: { name: "Mercedes-AMG GT", price: "$60,000" },
  kia: { name: "Kia Sportage NQ5", price: "$80,000" },
  porsche: { name: "Porsche 911 Carrera", price: "$120,000" },
  lamborghini: { name: "Lamborghini Urus", price: "$220,000" },
  range: { name: "Range Rover Sport", price: "$95,000" },
  ferrari: { name: "Ferrari F8 Tributo", price: "$280,000" },
  tesla: { name: "Tesla Model S Plaid", price: "$75,000" }
};
 
let selectedCar = null;
if (carKey && cars[carKey]) {
  selectedCar = cars[carKey];
} else if (stored) {
  selectedCar = stored;
}
 
if (selectedCar) {
  document.ge('order-banner').classList.add('visible');
  document.getElementById('banner-car-name').textContent = selectedCar.name;
  document.getElementById('banner-car-price').textContent = selectedCar.price;
  document.getElementById('car-input').value = `${selectedCar.name} — ${selectedCar.price}`;
}
 
function showSuccess(fname, carName, email, phone) {
  document.getElementById('back-bar').style.display = 'none';
  document.getElementById('order-banner').style.display = 'none';
  document.getElementById('form-card').style.display = 'none';
 
  const screen = document.getElementById('success-screen');
  screen.classList.add('visible');
 
  document.getElementById('success-msg').textContent =
    `Thank you, ${fname}! Your order for the ${carName} has been received. Our specialist will contact you at ${email} or ${phone} within 24 hours to finalize the details.`;
 
  localStorage.removeItem('selectedCar');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
 
function submitOrder() {
  const fname = document.getElementById('fname').value.trim();
  const lname = document.getElementById('lname').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const payment = document.getElementById('payment').value;
  const terms = document.getElementById('terms').checked;
 
  const carName = selectedCar ? selectedCar.name : 'your selected car';
 
  if (!fname || !lname) { alert('Please enter your full name.'); return; }
  if (!email || !email.includes('@')) { alert('Please enter a valid email address.'); return; }
  if (!phone) { alert('Please enter your phone number.'); return; }
  if (!payment) { alert('Please select a payment method.'); return; }
  if (!terms) { alert('Please agree to the Terms & Conditions.'); return; }
 
  const btn = document.getElementById('send-btn');
  btn.disabled = true;
  btn.textContent = 'PROCESSING…';
window.location.href = "product.html";
  const orderData = {
    firstName: fname,
    lastName: lname,
    email: email,
    phone: phone,
    product: carName,
    paymentMethod: payment,
    date: new Date().toISOString()
  };
 
  fetch("http://localhost:4000/contacts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData)
  })
  .then(response => {
    if (!response.ok) { throw new Error('Network response was not ok'); }
    return response.json();
  })
  .then(() => {
      alert(`✅ Your request has been sent successfully, ${fname}`); 
  })
  .catch(error => {
    console.error('Error:', error);
    alert('Something went wrong, please try again.');
    btn.disabled = false;
    btn.textContent = 'SEND ORDER';
  });
}