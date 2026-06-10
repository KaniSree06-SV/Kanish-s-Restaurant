let slides = document.querySelectorAll(".slide");
let currentSlide = 0;

setInterval(() => {

slides[currentSlide].classList.remove("active");

currentSlide++;

if(currentSlide >= slides.length){
currentSlide = 0;
}

slides[currentSlide].classList.add("active");

},3000);

/* CART */

let cart = [];
let activeCategory = "all";

function showMessage(message,type="success"){

$("#messageBox")
.removeClass("error success")
.addClass(type)
.text(message)
.addClass("show");

setTimeout(() => {
$("#messageBox").removeClass("show");
},2500);

}

function getCartTotal(){

return cart.reduce((sum,item)=>sum + item.price,0);

}

function renderCart(){

$("#cartCount").text(cart.length);

$("#cartTotal").text(getCartTotal());

if(cart.length === 0){

$("#cartItems").html(`
<p class="empty-cart">Your cart is empty.</p>
`);

return;

}

$("#cartItems").html(

cart.map((item,index)=>`

<div class="cart-item">

<div>
<strong>${item.name}</strong>
<span>Rs.${item.price}</span>
</div>

<button class="remove-cart"
data-index="${index}">
Remove
</button>

</div>

`).join("")

);

}

/* SEARCH + FILTER */

function renderMenuVisibility(){

let searchValue = $("#searchInput")
.val()
.toLowerCase()
.trim();

let visibleCount = 0;

$(".food-card").each(function(){

let cardText = $(this)
.find("h3")
.text()
.toLowerCase();

let category = $(this).data("category");

let categoryMatches =
activeCategory === "all" ||
category === activeCategory;

let searchMatches =
cardText.includes(searchValue);

let shouldShow =
categoryMatches && searchMatches;

if(shouldShow){

$(this).fadeIn();

visibleCount++;

}else{

$(this).hide();

}

});

if(visibleCount === 0){

$("#noResults").show();

}else{

$("#noResults").hide();

}

}

/* SEARCH */

$("#searchInput").on("keyup",function(){

renderMenuVisibility();

});

/* ENTER KEY SEARCH */

$("#searchInput").keypress(function(e){

if(e.which == 13){

e.preventDefault();

renderMenuVisibility();

}

});

/* FILTER */

$(".filter-btn").click(function(){

$(".filter-btn").removeClass("active");

$(this).addClass("active");

activeCategory = $(this).data("category");

renderMenuVisibility();

});

/* ADD CART */

$(".add-cart").click(function(){

let name = $(this).data("name");

let price = parseInt($(this).data("price"));

cart.push({
name,
price
});

renderCart();

showMessage(name + " added to cart");

});

/* REMOVE CART */

$("#cartItems").on("click",".remove-cart",function(){

let index = $(this).data("index");

let removedItem = cart[index];

cart.splice(index,1);

renderCart();

showMessage(removedItem.name + " removed");

});

/* OPEN CART */

$("#cartBtn").click(function(){

$("#cartSidebar").addClass("active");

});

/* CLOSE CART */

$("#closeCart").click(function(){

$("#cartSidebar").removeClass("active");

});

/* LOGIN POPUP */

$("#loginBtn").click(function(){

$("#loginPopup").css("display","flex");

});

$("#closeLogin").click(function(){

$("#loginPopup").hide();

});

/* LOGIN SAVE */

$("#loginSubmit").click(function(){

let email = $("#loginEmail").val().trim();

let password = $("#loginPassword").val().trim();

if(email === "" || password === ""){

$("#loginMessage")
.css("color","red")
.text("Please fill all fields");

return;

}

$.post("login.php",{

email:email,
password:password

},function(response){

if(response.trim() === "success"){

$("#loginMessage")
.css("color","green")
.text("Login successful");

showMessage("Login successful");

setTimeout(()=>{

$("#loginPopup").hide();

},1000);

}else{

$("#loginMessage")
.css("color","red")
.text("Login failed");

}

});

});

/* DARK MODE */

$("#themeToggle").click(function(){

$("body").toggleClass("light");

});

/* PLACE ORDER */

$("#placeOrderBtn").click(function(){

if(cart.length == 0){

showMessage("Cart is empty","error");

return;

}

let customerPhone =
$("#customerPhone").val().trim();

let deliveryAddress =
$("#deliveryAddress").val().trim();

if(customerPhone === "" ||
deliveryAddress === ""){

showMessage(
"Please enter phone number and address",
"error"
);

return;

}

let pendingOrders = cart.length;

let orderFailed = false;

cart.forEach(item => {

$.post("order.php",{

food_name:item.name,
food_price:item.price,
customer_phone:customerPhone,
delivery_address:deliveryAddress

},function(response){

if($.trim(response)!=="Saved"){

orderFailed = true;

}

pendingOrders--;

if(pendingOrders === 0){

if(orderFailed){

showMessage(
"Order failed",
"error"
);

return;

}

showMessage("Order placed successfully");

cart = [];

renderCart();

$("#customerPhone").val("");

$("#deliveryAddress").val("");

$("#cartSidebar").removeClass("active");

}

});

});

});

renderCart();

renderMenuVisibility();