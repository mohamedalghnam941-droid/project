const cart = [];
const buyButtons = document.querySelectorAll(".product button");
const cartItemsContainer = document.getElementById("cart-items");

buyButtons.forEach(button => {
  button.addEventListener("click", () => {
    alert("Thank you for your interest! Our team will contact you soon.");

    const product = button.closest(".product");
    const productName = product.querySelector("h3").textContent;
    const productPrice = product.querySelector(".price").textContent;

    cart.push({ name: productName, price: productPrice });

    button.textContent = "Added";
    button.disabled = true;
    button.style.backgroundColor = "#777";

    updateCart();
  });
});
function updateCart() {
  cartItemsContainer.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price}`;
    cartItemsContainer.appendChild(li);
  });
}