// function addToCart(product) {
//     alert(product + " added to cart!");
// }


let cartCount = 0;

function addToCart(product) {
    cartCount++;
    document.getElementById("cartCount").innerText = cartCount;
    alert(product + " added to cart!");
}

function searchProduct() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.getElementsByClassName("product-card");

    for (let item of products) {
        let name = item.querySelector(".name").innerText.toLowerCase();
        item.style.display = name.includes(input) ? "block" : "none";
    }
}
