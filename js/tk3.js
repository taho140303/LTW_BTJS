function calculateTotal(subtotal) {
  const shipping = subtotal > 50 ? 0 : 5;
  return subtotal + shipping;
}

function handleCalc() {
  const subtotal = Number(document.getElementById("subtotal").value);
  document.getElementById("result").textContent =
    "Tổng thanh toán: $" + calculateTotal(subtotal);
}
