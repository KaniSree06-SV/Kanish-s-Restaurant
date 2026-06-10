<?php

include 'db.php';

function ensureOrderColumn($conn,$column,$definition){
$column = mysqli_real_escape_string($conn,$column);
$check = mysqli_query($conn,"SHOW COLUMNS FROM orders LIKE '$column'");

if($check && mysqli_num_rows($check) == 0){
mysqli_query($conn,"ALTER TABLE orders ADD $column $definition");
}
}

if(isset($_POST['food_name']) && isset($_POST['food_price'])){

ensureOrderColumn($conn,"customer_phone","VARCHAR(20)");
ensureOrderColumn($conn,"delivery_address","TEXT");

$food_name = mysqli_real_escape_string($conn,$_POST['food_name']);
$food_price = mysqli_real_escape_string($conn,$_POST['food_price']);
$customer_phone = mysqli_real_escape_string($conn,$_POST['customer_phone'] ?? '');
$delivery_address = mysqli_real_escape_string($conn,$_POST['delivery_address'] ?? '');

$sql = "INSERT INTO orders(food_name,food_price,customer_phone,delivery_address)
VALUES('$food_name','$food_price','$customer_phone','$delivery_address')";

if(mysqli_query($conn,$sql)){
echo "Saved";
}
else{
echo "Error";
}

}

?>
