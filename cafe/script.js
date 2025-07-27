function orderNow() {
  alert("Thank you for choosing Foodie's Cafe! Your order will be ready soon.");
}

document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  alert("Thank you! We have received your message.");
  this.reset();
});