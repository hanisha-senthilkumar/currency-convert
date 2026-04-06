const apiBase = "https://v6.exchangerate-api.com/v6";
const fromDropDown = document.getElementById("from-currency-select");
const toDropDown = document.getElementById("to-currency-select");
const result = document.getElementById("result");

// create dropdown from the currency array
currencies.forEach((currency) => {
    const option = document.createElement("option");
    option.value = currency;
    option.text = currency;
    fromDropDown.add(option);
});

currencies.forEach((currency) => {
    const option = document.createElement("option");
    option.value = currency;
    option.text = currency;
    toDropDown.add(option);
});

fromDropDown.value = "USD";
toDropDown.value = "INR";

const getApiUrl = () => `${apiBase}/${apiKey}/latest/USD`;

const convertCurrency = () => {
    const amountInput = document.querySelector("#amount").value.trim();
    const amount = parseFloat(amountInput);
    const fromCurrency = fromDropDown.value;
    const toCurrency = toDropDown.value;

    if (!apiKey || apiKey === "YOUR_API_KEY_HERE") {
        result.textContent = "Error: please add your real API key in api-key.js.";
        return;
    }

    if (!amountInput || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount to convert.");
        return;
    }

    fetch(getApiUrl())
        .then((resp) => {
            if (!resp.ok) {
                throw new Error(`Network error ${resp.status}`);
            }
            return resp.json();
        })
        .then((data) => {
            if (data.result && data.result !== "success") {
                throw new Error(data["error-type"] || "API error");
            }

            const fromExchangeRate = data.conversion_rates[fromCurrency];
            const toExchangeRate = data.conversion_rates[toCurrency];
            const convertedAmount = (amount / fromExchangeRate) * toExchangeRate;

            result.textContent = `${amount} ${fromCurrency} = ${convertedAmount.toFixed(2)} ${toCurrency}`;
        })
        .catch((error) => {
            result.textContent = `Conversion failed: ${error.message}`;
            console.error(error);
        });
};

document.querySelector("#convert-button").addEventListener("click", convertCurrency);
window.addEventListener("load", convertCurrency);
