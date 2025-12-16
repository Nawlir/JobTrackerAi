// SIGNUP
async function signup() {
    const username = document.getElementById("Enter_Uname")?.value;
    const password = document.getElementById("Enter_Pass")?.value;
    const recovery_email = document.getElementById("Enter_RecoveryEmail")?.value;

    if (!username || !password || !recovery_email) {
        alert("Please fill out all fields.");
        return;
    }

    const res = await fetch("http://localhost:3000/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, recovery_email })
    });

    const data = await res.json();
    alert(data.message);

    if (res.ok) {
        window.location.href = "JobTrackerAi_Login.html";
    }
}



// LOGIN
async function login() {
    const username = document.getElementById("Enter_Username")?.value;
    const password = document.getElementById("Enter_Password")?.value;

    if (!username || !password) {
        alert("Enter username and password.");
        return;
    }

    const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    });

    const data = await res.json();

    if (!res.ok) {
        alert(data.message);
        return;
    }

    // Store user_id in browser
    localStorage.setItem("user_id", data.user_id);

    window.location.href = "JobTrackerAi_Home.html";
}



// LOAD DASHBOARD DATA
async function loadDashboard() {
    const user_id = localStorage.getItem("user_id");

    if (!user_id) {
        console.log("User not logged in.");
        return;
    }

    const res = await fetch(`http://localhost:3000/applications/${user_id}`);
    const apps = await res.json();

    const tbody = document.getElementById("Table_Body");
    if (!tbody) return;

    tbody.innerHTML = "";

    apps.forEach(app => {
        tbody.innerHTML += `
            <tr onclick="location.href='JobTrackerAi_EditApplication.html?id=${app.application_id}'">
                <td>${app.company_name}</td>
                <td>${app.title}</td>
                <td>${new Date(app.applied_at).toLocaleDateString()}</td>
                <td>${app.status}</td>
            </tr>
        `;
    });
}



// ADD APPLICATION
async function addApp() {
    const user_id = localStorage.getItem("user_id");
    const company_name = document.getElementById("Enter_Name")?.value;
    const title = document.getElementById("Enter_Title")?.value;
    const applied_at = document.getElementById("Enter_Date")?.value;
    const status = "Submitted";

    if (!company_name || !title || !applied_at) {
        alert("Please fill out all required fields.");
        return;
    }

    await fetch("http://localhost:3000/applications/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id, company_name, title, status })
    });

    window.location.href = "JobTrackerAi_Home.html";
}



// LOGOUT
function logout() {
    localStorage.removeItem("user_id");
    window.location.href = "JobTrackerAi_Login.html";
}

// AI Chatbot


function getBotResponse(userText) {
    const text = userText.toLowerCase();
    
    if (text.includes("hello") || text.includes("hi")) {
        return "Hello! How can I help you today?";
    } else if (text.includes("how are you")) {
        return "I'm doing great, thanks for asking!";
    } else if (text.includes("bye")) {
        return "Goodbye! Have a great day!";
    } else if (text.includes("help")) {
        return "I can answer questions about our services. What would you like to know?";
    } else if(text.includes("Company 1") || text.includes("company 1")) {
        return "Company: Company 1 | Job Title 1 | Application Date: 11-Nov-2025 | Status: Submitted";
    } else if(text.includes("Company 2") || text.includes("company 2")) {
        return "Company: Company 2 | Job Title 2 | Application Date: 10-Nov-2025 | Status: Rejected";
    } else if(text.includes("Company 3") || text.includes("company 3")) {
        return "Company: Company 3 | Job Title 3 | Application Date: 10-Nov-2025 | Status: Submitted";
    } else if(text.includes("Company 4") || text.includes("company 4")) {
        return "Company: Company 4 | Job Title 4 | Application Date: 08-Nov-2025 | Status: Submitted";
    } else if(text.includes("Company 5") || text.includes("company 5")) {
        return "Company: Company 5 | Job Title 5 | Application Date: 08-Nov-2025 | Status: Rejected";
    } else if(text.includes("Company 6") || text.includes("company 6")) {
        return "Company: Company 6 | Job Title 6 | Application Date: 08-Nov-2025 | Status: Submitted";
    } else if(text.includes("Company 7") || text.includes("company 7")) {
        return "Company: Company 7 | Job Title 7 | Application Date: 11-Nov-2025 | Status: Interviewing";
    } else {
        return "I dont know how to answer that, please be more specific"
    }

}

function addMessage(sender, text) {
    const chatWindow = document.getElementById("Chat_Window");

    const msg = document.createElement("div");
    msg.className = sender === "user" ? "user-msg" : "bot-msg";
    msg.textContent = text;

    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

document.getElementById("Chat_Send").addEventListener("click", () => {
    const input = document.getElementById("Chat_Input");
    const text = input.value.trim();
    if (text === "") return;

    addMessage("user", text);

    // fake reply
    setTimeout(() => {
        addMessage("bot", getBotResponse(text));
    }, 600);

    input.value = "";
});
