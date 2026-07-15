// ==========================================
// 1. BACKGROUND COLOR SWITCHER LOGIC
// ==========================================
const colors = ["#eef8ff", 
    "#fff0f5", 
    "#f0fff0", 
    "#fffacd", 
    "#e6e6fa"];
let colorIndex = 0;
document.getElementById("colorBtn").addEventListener("click", function() {
    document.body.style.backgroundColor = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length; 
});
// ==========================================
// 2. LIVE WIKIPEDIA API SEARCH LOGIC
// ==========================================
const searchInput = document.getElementById("searchInput");
const resultsContainer = document.getElementById("results-container");

searchInput.addEventListener("keypress", async function(event) {
    if (event.key === "Enter") {
        const query = searchInput.value.trim();
        if (!query) return; 
        resultsContainer.innerHTML = "<p>Searching the web...</p>";
        try {
            const apiUrl = `https://wikipedia.org{encodeURIComponent(query)}&limit=3&namespace=0&format=json&origin=*`;
            const response = await fetch(apiUrl);
            if (!response.ok) {
                throw new Error("API call failed.");
            }
            const data = await response.json();
            const titles = data[1];
            const descriptions = data[2];
            resultsContainer.innerHTML = "";
            if (titles.length === 0) {
                resultsContainer.innerHTML = "<p>No results found. Try another keyword!</p>";
                return;
            }
            titles.forEach((title, i) => {
                const description = descriptions[i] || "No snippet summary description available for this specific article.";
                const cardHTML = `
                    <div class="box1">
                        <!-- Pulls a random stock image placeholder to keep your image layouts filled -->
                        <img src="https://picsum.photos{i}" alt="Dynamic Box Visual">
                        <h3>${title}</h3>
                        <p style="margin-top: 8px; font-size: 14px;">${description}</p>
                    </div>
                `;
                resultsContainer.innerHTML += cardHTML;
            });

        } catch (error) {
            console.error("Error connecting to API:", error);
            resultsContainer.innerHTML = "<p style='color: red;'>Failed to retrieve live data. Please check your internet connection.</p>";
        }
    }
});
const form = document.getElementById("registerForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    document.getElementById("nameError").innerHTML="";
    document.getElementById("emailError").innerHTML="";
    document.getElementById("phoneError").innerHTML="";
    document.getElementById("passwordError").innerHTML="";

    let valid=true;

    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value.trim();
    let phone=document.getElementById("phone").value.trim();
    let password=document.getElementById("password").value.trim();

    if(name==""){
        document.getElementById("nameError").innerHTML="Name is required";
        valid=false;
    }

    let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(!email.match(emailPattern)){
        document.getElementById("emailError").innerHTML="Enter a valid email";
        valid=false;
    }

    let phonePattern=/^[0-9]{10}$/;

    if(!phone.match(phonePattern)){
        document.getElementById("phoneError").innerHTML="Enter a valid 10-digit phone number";
        valid=false;
    }

    if(password.length<6){
        document.getElementById("passwordError").innerHTML="Password must contain at least 6 characters";
        valid=false;
    }

    if(valid){
        alert("Registration Successful!");
        form.reset();
    }

});
