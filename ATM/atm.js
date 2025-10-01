document.addEventListener("DOMContentLoaded", function() {
    const correctPin = "2005"; // Set your PIN
    let balance = 50000; // Initial balance

    const pinScreen = document.getElementById("pin-screen");
    const menuScreen = document.getElementById("menu-screen");

    const pinInput = document.getElementById("pin");
    const pinMessage = document.getElementById("pin-message");
    const loginBtn = document.getElementById("loginBtn");

    const balanceDisplay = document.getElementById("balance-display");
    const amountInput = document.getElementById("amount");
    const message = document.getElementById("message");
    const depositBtn = document.getElementById("depositBtn");
    const withdrawBtn = document.getElementById("withdrawBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    // Login
    loginBtn.addEventListener("click", function() {
        if (pinInput.value === correctPin) {
            pinScreen.classList.add("hidden");
            menuScreen.classList.remove("hidden");
            updateBalance();
        } else {
            pinMessage.textContent = "❌ Incorrect PIN";
            pinMessage.style.color = "red";
        }
        pinInput.value = "";
    });

    // Deposit
    depositBtn.addEventListener("click", function() {
        const amount = Number(amountInput.value);
        if (amount > 0) {
            balance += amount;
            updateBalance();
            showMessage(`✅ Deposited ₹${amount}`, "green");
        } else {
            showMessage("❌ Enter a valid amount", "red");
        }
        amountInput.value = "";
    });

    // Withdraw
    withdrawBtn.addEventListener("click", function() {
        const amount = Number(amountInput.value);
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            updateBalance();
            showMessage(`✅ Withdrawn ₹${amount}`, "green");
        } else if (amount > balance) {
            showMessage("❌ Insufficient balance", "red");
        } else {
            showMessage("❌ Enter a valid amount", "red");
        }
        amountInput.value = "";
    });

    // Logout
    logoutBtn.addEventListener("click", function() {
        menuScreen.classList.add("hidden");
        pinScreen.classList.remove("hidden");
        showMessage("", "");
    });

    function updateBalance() {
        balanceDisplay.textContent = `Balance: ₹${balance}`;
    }

    function showMessage(text, color) {
        message.textContent = text;
        message.style.color = color;
    }
});
