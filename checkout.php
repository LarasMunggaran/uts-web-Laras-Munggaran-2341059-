<!DOCTYPE html>
<html>
<head>
    <title>Checkout</title>
    <link rel="stylesheet" href="style.css">
    <script src="script.js"></script>
</head>
<body>

<div class="container">
<h2>Checkout</h2>

<form id="form-checkout">
    <label>Nama:</label>
    <input type="text" id="nama" required>

    <label>No HP/WA:</label>
    <input type="text" id="nohp" required>

    <label>Alamat:</label>
    <textarea id="alamat" required></textarea>

    <button type="button" class="btn" onclick="checkoutNow()">Proses Pesanan</button>
</form>

<div id="checkout-result"></div>
</div>

</body>
</html>