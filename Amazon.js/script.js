document.addEventListener("DOMContentLoaded", function () {

    //Cart click alert
    const cart = document.querySelector(".nav-cart");
    cart.addEventListener("click", () => {
        if (cartItems.length === 0) {
            alert("Your cart is empty ");
        } else {
            alert(`Your cart contains:\n- ${cartItems.join("\n- ")}`);
        }
    });


    const searchInput = document.querySelector(".search-input");
    const searchIcon = document.querySelector(".search-icon");

    searchIcon.addEventListener("click", () => {
        let query = searchInput.value.trim();
        if (query) {
            alert(`Searching for: ${query}`);
        } else {
            alert("Please enter something to search!");
        }
    });

    //Back to top smooth scroll
    const backToTop = document.querySelector(".foot-panel1 a");
    backToTop.addEventListener("click", function (e) {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    //Add-to-cart + cart count logic
    let cartCount = 0;
    let cartItems = [];

    const seeMoreLinks = document.querySelectorAll(".box-content p");
    seeMoreLinks.forEach(link => {
        link.style.cursor = "pointer";
        link.addEventListener("click", (e) => {
            e.stopPropagation();

            let title = link.closest(".box-content").querySelector("h2").innerText;
            cartItems.push(title);

            cartCount++;
            document.getElementById("cart-count").textContent = cartCount;

            alert(`Added "${title}" to cart!`);
            console.log(`Cart now contains: ${cartItems.join(", ")}`);
        });
    });

    //Product detail popup / modal
    const boxes = document.querySelectorAll(".box");
    const modal = document.getElementById("product-modal");
    const modalTitle = document.getElementById("modal-title");
    const modalImage = document.getElementById("modal-image");
    const closeModal = document.getElementById("close-modal");

    boxes.forEach(box => {
        box.addEventListener("click", () => {
            let title = box.querySelector("h2").innerText;
            let bgImage = box.querySelector(".box-img").style.backgroundImage;
            let imageUrl = bgImage.slice(5, -2); // extract URL from background-image

            modalTitle.innerText = title;
            modalImage.src = imageUrl;
            modal.style.display = "block";
        });
    });

    closeModal.addEventListener("click", () => {
        modal.style.display = "none";
    });

    window.addEventListener("click", (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    });
});
