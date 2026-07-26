/* =========================
   AUTHENTICATION LOGIC (Login & Sign Up)
   ========================= */
let isSignUpMode = false;

// Helper function to act as our Database using LocalStorage
function getUsersDB() {
    let users = localStorage.getItem('serenityUsersDB');
    if (!users) {
        // Create a default user so you have something to test right away
        const defaultUsers = { "yogi": "password" };
        localStorage.setItem('serenityUsersDB', JSON.stringify(defaultUsers));
        return defaultUsers;
    }
    return JSON.parse(users);
}

function handleLogin() {
    clearError();

    // 1. Switch back to "Login" mode if currently in Sign Up
    if (isSignUpMode) {
        isSignUpMode = false;
        document.getElementById('confirmPassGroup').style.display = 'none';
        document.getElementById('formTitle').textContent = 'Welcome Back';
        document.getElementById('formSubtitle').textContent = 'Inhale the future, exhale the past.';

        document.getElementById('loginBtn').style.background = '';
        document.getElementById('signupBtn').style.background = 'rgba(0, 0, 0, 0.05)';
        return;
    }

    // 2. Grab inputs
    const usernameInput = document.getElementById('reelUsername').value.trim();
    const passwordInput = document.getElementById('reelPass').value.trim();

    if (usernameInput === "" || passwordInput === "") {
        showError("Please fill out all fields.");
        return;
    }

    if (/\d/.test(usernameInput)) {
        showError("Only letters are allowed in the username. No numbers!");
        return;
    }

    // 3. Check our "Database" for the user
    const usersDB = getUsersDB();

    if (!usersDB[usernameInput] || usersDB[usernameInput] !== passwordInput) {
        showError("No user found or incorrect password!");
        return;
    }

    // 4. Success - Loading Animation
    const btnSpan = document.querySelector("#loginBtn span");
    if (btnSpan) btnSpan.innerText = "Authenticating...";

    setTimeout(() => {
        // Redirect to dashboard or home page
        window.location.href = "index.html";
    }, 1500);
}

function handleSignUp() {
    clearError();

    // 1. Switch to "Sign Up" mode if currently in Login
    if (!isSignUpMode) {
        isSignUpMode = true;
        document.getElementById('confirmPassGroup').style.display = 'block';
        document.getElementById('formTitle').textContent = 'Create Account';
        document.getElementById('formSubtitle').textContent = 'Begin your journey with us.';

        document.getElementById('signupBtn').style.background = '';
        document.getElementById('loginBtn').style.background = 'rgba(0, 0, 0, 0.05)';
        return;
    }

    // 2. Grab inputs
    const usernameInput = document.getElementById('reelUsername').value.trim();
    const passwordInput = document.getElementById('reelPass').value.trim();
    const confirmInput = document.getElementById('reelConfirmPass').value.trim();

    if (usernameInput === "" || passwordInput === "" || confirmInput === "") {
        showError("Please fill out all fields.");
        return;
    }

    if (/\d/.test(usernameInput)) {
        showError("Only letters are allowed in the username. No numbers!");
        return;
    }

    if (passwordInput !== confirmInput) {
        showError("Passwords do not match!");
        return;
    }

    // 3. Check Database: Ensure username doesn't already exist
    const usersDB = getUsersDB();

    if (usersDB[usernameInput]) {
        showError("Username already exists! Please choose another or login.");
        return;
    }

    // 4. Save new user to the Database
    usersDB[usernameInput] = passwordInput;
    localStorage.setItem('serenityUsersDB', JSON.stringify(usersDB));

    // Success
    alert("Account created successfully! You can now log in.");

    // Switch the form back to login mode automatically
    document.getElementById('reelPass').value = '';
    document.getElementById('reelConfirmPass').value = '';
    handleLogin();
}

// Utility functions for error handling
function showError(msg) {
    const errorMsg = document.getElementById('reelError');
    if (errorMsg) {
        errorMsg.textContent = msg;
        errorMsg.style.display = 'block';
    }
}

function clearError() {
    const errorMsg = document.getElementById('reelError');
    if (errorMsg) {
        errorMsg.style.display = 'none';
        errorMsg.textContent = '';
    }
}


/* =========================
   AUTO EVENT CHANGER (Home)
   ========================= */
const events = [
    "🌟 International Yoga Day – June 21",
    "🌿 7-Day Meditation Retreat – July 10",
    "🌄 Beginner Wellness Workshop – August 5"
];
let eventIndex = 0;
setInterval(() => {
    const eventText = document.getElementById("eventText");
    if (!eventText) return;
    eventText.classList.add("fade");
    setTimeout(() => {
        eventIndex = (eventIndex + 1) % events.length;
        eventText.innerText = events[eventIndex];
        eventText.classList.remove("fade");
    }, 500);
}, 4000);


/* =========================
   DYNAMIC SCHEDULE LOGIC
   ========================= */
const classData = [
    // --- YOGA: OFFLINE ---
    { category: "Yoga", mode: "Offline", title: "Gentle Morning Yoga", instructor: "Sneha Patel", time: "06:00 AM - 07:30 AM", level: "Beginner", image: "https://images.unsplash.com/photo-1524863479829-916d8e77f114?auto=format&fit=crop&w=800&q=80" },
    { category: "Yoga", mode: "Offline", title: "Hatha Basics", instructor: "Sneha Patel", time: "09:00 AM - 10:00 AM", level: "Beginner", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop" },
    { category: "Yoga", mode: "Offline", title: "Vinyasa Flow", instructor: "Ravi Sharma", time: "07:00 AM - 08:30 AM", level: "Intermediate", image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop" },
    { category: "Yoga", mode: "Offline", title: "Power Yoga Pro", instructor: "Aisha Khan", time: "05:30 PM - 07:00 PM", level: "Advanced", image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=80" },
    { category: "Yoga", mode: "Offline", title: "Deep Stretch", instructor: "Ravi Sharma", time: "10:00 AM - 11:30 AM", level: "Intermediate", image: "https://images.unsplash.com/photo-1573590330099-d6c7355ec595?auto=format&fit=crop&w=800&q=80" },

    // --- YOGA: ONLINE ---
    { category: "Yoga", mode: "Online", title: "Gentle Morning Yoga", instructor: "Sneha Patel", time: "06:00 AM - 07:30 AM", level: "Beginner", image: "https://images.unsplash.com/photo-1524863479829-916d8e77f114?auto=format&fit=crop&w=800&q=80" },
    { category: "Yoga", mode: "Online", title: "Power Yoga Pro", instructor: "Aisha Khan", time: "07:30 AM - 08:30 AM", level: "Advanced", image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=800&q=80" },
    { category: "Yoga", mode: "Online", title: "Deep Stretch", instructor: "Ravi Sharma", time: "06:00 PM - 07:00 PM", level: "Intermediate", image: "https://images.unsplash.com/photo-1573590330099-d6c7355ec595?auto=format&fit=crop&w=800&q=80" },
    { category: "Yoga", mode: "Online", title: "Morning Sun Salutations", instructor: "Aisha Khan", time: "06:30 AM - 07:30 AM", level: "All Levels", image: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?q=80&w=800&auto=format&fit=crop" },

    // --- MEDITATION: OFFLINE ---
    { category: "Meditation", mode: "Offline", title: "Intro to Breathwork", instructor: "Marcus Thorne", time: "08:00 AM - 08:45 AM", level: "Beginner", image: "https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=800&auto=format&fit=crop" },
    { category: "Meditation", mode: "Offline", title: "Chakra Alignment", instructor: "Ananya Iyer", time: "05:00 PM - 06:00 PM", level: "Intermediate", image: "https://images.unsplash.com/photo-1602192509154-0b900ee1f851?q=80&w=800&auto=format&fit=crop" },
    { category: "Meditation", mode: "Offline", title: "Deep Vipassana", instructor: "Kabir Das", time: "05:00 AM - 06:30 AM", level: "Advanced", image: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=800&auto=format&fit=crop" },
    { category: "Meditation", mode: "Offline", title: "Zen Sound Bath", instructor: "Ananya Iyer", time: "06:00 PM - 07:00 PM", level: "All Levels", image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop" },

    // --- MEDITATION: ONLINE ---
    { category: "Meditation", mode: "Online", title: "Guided Mindfulness", instructor: "Marcus Thorne", time: "08:00 PM - 08:45 PM", level: "Beginner", image: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?q=80&w=800&auto=format&fit=crop" },
    { category: "Meditation", mode: "Online", title: "Insight Meditation", instructor: "Kabir Das", time: "07:00 PM - 08:00 PM", level: "Intermediate", image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=800&auto=format&fit=crop" },
    { category: "Meditation", mode: "Online", title: "Transcendental Deep Dive", instructor: "Ananya Iyer", time: "09:00 PM - 10:00 PM", level: "Advanced", image: "https://images.unsplash.com/photo-1515023115689-589c33041d3c?q=80&w=800&auto=format&fit=crop" },
    { category: "Meditation", mode: "Online", title: "Evening Unwind", instructor: "Marcus Thorne", time: "10:00 PM - 10:30 PM", level: "All Levels", image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=800&auto=format&fit=crop" }
];
let currentCategory = "Yoga";
let currentMode = "Offline";
let currentLevel = "All";

function setCategory(category, element) {
    currentCategory = category;
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    renderClasses();
}

function setMode(mode, element) {
    currentMode = mode;
    document.querySelectorAll('.mode-btn').forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
    renderClasses();
}

function setLevel(level) {
    currentLevel = level;
    renderClasses();
}

function bookClass(title, instructor, time, mode) {
    localStorage.setItem("selectedClass", title);
    localStorage.setItem("selectedInstructor", instructor);
    localStorage.setItem("selectedTime", time);
    localStorage.setItem("selectedMode", mode);
    localStorage.setItem("selectedCategory", currentCategory);

    window.location.href = "booking-options.html";
}

function renderClasses() {
    const grid = document.getElementById("classGrid");
    if (!grid) return;
    grid.innerHTML = "";

    const filteredClasses = classData.filter(c => {
        const matchCategory = c.category === currentCategory;
        const matchMode = c.mode === currentMode;
        const matchLevel = (currentLevel === "All") || (c.level === currentLevel) || (c.level === "All Levels");

        return matchCategory && matchMode && matchLevel;
    });

    if (filteredClasses.length === 0) {
        grid.innerHTML = `<p style="text-align:center; width:100%; color:#555; font-size:18px;">No classes available for this specific filter combination right now.</p>`;
        return;
    }

    filteredClasses.forEach(c => {
        grid.innerHTML += `
            <div class="class-card">
                <div class="class-image" style="background-image: url('${c.image}')">
                    <div class="class-badge">${c.level}</div>
                </div>
                <div class="class-details">
                    <h3>${c.title}</h3>
                    <p class="class-info">👤 Instructor: <strong>${c.instructor}</strong></p>
                    <p class="class-info">🕒 Time: ${c.time}</p>
                    <p class="class-info">📍 Mode: ${c.mode}</p>
                    <button class="book-btn" onclick="bookClass('${c.title}', '${c.instructor}', '${c.time}', '${c.mode}')">Book Now</button>
                </div>
            </div>`;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("classGrid")) renderClasses();
});


/* =========================
   BOOKING OPTIONS LOGIC 
   ========================= */
let chosenTime = "";
let personsCount = 1;
const maxCapacity = 20;

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("selectedTitle")) {
        document.getElementById("selectedTitle").innerText = localStorage.getItem("selectedClass") || "Class";
        document.getElementById("selectedInstructor").innerText = localStorage.getItem("selectedInstructor") || "Instructor";
        document.getElementById("selectedMode").innerText = localStorage.getItem("selectedMode") || "Offline";
    }
});

function selectTime(time, element) {
    chosenTime = time;
    document.querySelectorAll('.time-btn').forEach(btn => btn.classList.remove('selected'));
    element.classList.add('selected');
    document.getElementById("timeError").style.display = "none";
}

function changeSeats(amount) {
    let newCount = personsCount + amount;
    if (newCount < 1) newCount = 1;
    if (newCount > 5) { alert("Max 5 persons at a time."); newCount = 5; }
    personsCount = newCount;
    document.getElementById("seatCount").innerText = personsCount;
    document.getElementById("seatsRemaining").innerText = maxCapacity - personsCount;
}

function confirmBookingOptions() {
    if (chosenTime === "") {
        document.getElementById("timeError").style.display = "block";
        return;
    }
    localStorage.setItem("finalTime", chosenTime);
    localStorage.setItem("numberOfPersons", personsCount);
    window.location.href = "trainer.html";
}


/* =========================
   DYNAMIC TRAINER DATABASE
   ========================= */
const trainersDB = {
    "Ravi Sharma": {
        category: "Yoga",
        img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1000&auto=format&fit=crop",
        spec: "🌿 Vinyasa & Hatha Flow (Male)",
        rating: "⭐⭐⭐⭐⭐ 4.9/5.0 (120 Reviews)",
        videoUrl: "https://www.youtube.com/embed/v7AYKMP6rOE" // All using Ravi's video for stability
    },
    "Sneha Patel": {
        category: "Yoga",
        img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1000&auto=format&fit=crop",
        spec: "🌿 Beginner Wellness (Female)",
        rating: "⭐⭐⭐⭐⭐ 4.8/5.0 (95 Reviews)",
        videoUrl: "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    "Aisha Khan": {
        category: "Yoga",
        img: "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?q=80&w=1000&auto=format&fit=crop",
        spec: "🌿 Power Yoga & Strength (Female)",
        rating: "⭐⭐⭐⭐⭐ 4.9/5.0 (150 Reviews)",
        videoUrl: "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    "Kabir Das": {
        category: "Meditation",
        img: "https://images.unsplash.com/photo-1508672019048-805c876b67e2?q=80&w=1000&auto=format&fit=crop",
        spec: "🧘 Deep Vipassana (Male)",
        rating: "⭐⭐⭐⭐⭐ 4.7/5.0 (80 Reviews)",
        videoUrl: "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    "Ananya Iyer": {
        category: "Meditation",
        img: "https://images.unsplash.com/photo-1528319725582-ddc096101511?q=80&w=1000&auto=format&fit=crop",
        spec: "🧘 Sound Bath & Mindfulness (Female)",
        rating: "⭐⭐⭐⭐⭐ 5.0/5.0 (200 Reviews)",
        videoUrl: "https://www.youtube.com/embed/v7AYKMP6rOE"
    },
    "Marcus Thorne": {
        category: "Meditation",
        img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=1000&auto=format&fit=crop",
        spec: "🧘 Stress Relief & Breathwork (Male)",
        rating: "⭐⭐⭐⭐⭐ 4.8/5.0 (110 Reviews)",
        videoUrl: "https://www.youtube.com/embed/v7AYKMP6rOE"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    // Logic for trainer.html
    if (document.getElementById("trainerDropdown")) {
        const savedCategory = localStorage.getItem("selectedCategory") || "Yoga";
        const savedInstructor = localStorage.getItem("selectedInstructor");

        document.getElementById("trainerCategoryLabel").innerText = `Available ${savedCategory} Instructors`;
        const dropdown = document.getElementById("trainerDropdown");
        dropdown.innerHTML = "";

        for (let name in trainersDB) {
            if (trainersDB[name].category === savedCategory) {
                dropdown.innerHTML += `<option value="${name}">${name} - ${trainersDB[name].spec}</option>`;
            }
        }

        if (trainersDB[savedInstructor] && trainersDB[savedInstructor].category === savedCategory) {
            dropdown.value = savedInstructor;
        }

        updateTrainerPage();
    }

    // Logic for summary.html
    if (document.getElementById("sumClass")) {
        document.getElementById("sumClass").innerText = localStorage.getItem("selectedClass") || "N/A";
        document.getElementById("sumTrainer").innerText = localStorage.getItem("finalTrainer") || "Ravi Sharma";
        document.getElementById("sumTime").innerText = localStorage.getItem("finalTime") || "N/A";
        const persons = localStorage.getItem("numberOfPersons") || "1";
        document.getElementById("sumPersons").innerText = persons + (parseInt(persons) === 1 ? " Person" : " Persons");
        document.getElementById("sumTotal").innerText = parseInt(persons) * 500;

        // Show participants list
        const participantsEl = document.getElementById("sumParticipants");
        if (participantsEl) {
            try {
                const participantsData = JSON.parse(localStorage.getItem("participants") || "[]");
                if (participantsData.length > 0) {
                    participantsEl.innerHTML = participantsData
                        .map((p, i) => `${i + 1}. ${p.name || "—"} <span style="color:#a5d6a7; font-size:12px;">(${p.phone || "—"})</span>`)
                        .join("<br>");
                } else {
                    participantsEl.innerText = localStorage.getItem("userName") || "—";
                }
            } catch (e) {
                participantsEl.innerText = localStorage.getItem("userName") || "—";
            }
        }

        // Update the payment button total text
        if (document.getElementById("btnTotalText")) {
            document.getElementById("btnTotalText").innerText = document.getElementById("sumTotal").innerText;
        }
    }
});

function updateTrainerPage() {
    const selectedTrainer = document.getElementById("trainerDropdown").value;
    const data = trainersDB[selectedTrainer];

    if (data) {
        document.getElementById("trainerImageBg").style.backgroundImage = `url('${data.img}')`;
        document.getElementById("trainerNameDisplay").innerText = selectedTrainer;
        document.getElementById("trainerSpecDisplay").innerText = data.spec;
        document.getElementById("trainerRatingDisplay").innerText = data.rating;
        document.getElementById("trainerVideoFrame").src = "";
    }
}

function confirmTrainerAndGoToRegister() {
    const selectedTrainer = document.getElementById("trainerDropdown").value;
    localStorage.setItem("finalTrainer", selectedTrainer);
    window.location.href = "register.html";
}

function openVideoModal() {
    document.getElementById("videoModal").style.display = "flex";
    const loading = document.getElementById("videoLoading");
    const localVideo = document.getElementById("localVideo");
    const youtubeFrame = document.getElementById("trainerVideoFrame");

    if (loading) loading.style.display = "flex";

    const selectedTrainer = document.getElementById("trainerDropdown").value;
    const data = trainersDB[selectedTrainer];

    if (data && data.videoUrl) {
        if (data.videoUrl.endsWith(".mp4")) {
            // PLAY LOCAL VIDEO
            youtubeFrame.style.display = "none";
            localVideo.style.display = "block";
            localVideo.src = data.videoUrl;
            localVideo.play();
            if (loading) loading.style.display = "none";
        } else {
            // PLAY YOUTUBE IFRAME
            localVideo.style.display = "none";
            localVideo.pause();
            youtubeFrame.style.display = "block";
            youtubeFrame.src = `${data.videoUrl}?autoplay=1&mute=1&rel=0&modestbranding=1`;
        }
    } else {
        if (loading) loading.style.display = "none";
        alert("Intro video for this trainer is coming soon!");
        closeVideoModal();
    }
}

function closeVideoModal() {
    document.getElementById("videoModal").style.display = "none";
    document.getElementById("trainerVideoFrame").src = "";
    
    const localVideo = document.getElementById("localVideo");
    if (localVideo) {
        localVideo.pause();
        localVideo.src = "";
        localVideo.style.display = "none";
    }

    const loading = document.getElementById("videoLoading");
    if (loading) loading.style.display = "none";
}


/* =========================
   PROGRESSIVE FORM LOGIC 
   ========================= */
document.addEventListener("DOMContentLoaded", () => {
    const classInfoEl = document.getElementById("regClassInfo");
    if (classInfoEl) {
        const savedClass = localStorage.getItem("selectedClass");
        const savedMode = localStorage.getItem("selectedMode");
        const savedPersons = parseInt(localStorage.getItem("numberOfPersons")) || 1;
        if (savedClass) classInfoEl.innerText = `${savedClass} (${savedMode}) for ${savedPersons} Person(s)`;

        // Dynamically generate one registration card per person
        const container = document.getElementById("personsContainer");
        if (container) {
            container.innerHTML = "";
            for (let i = 1; i <= savedPersons; i++) {
                const label = savedPersons === 1 ? "Your Details" : (i === 1 ? "Your Details (Person 1)" : `Person ${i} Details`);
                container.innerHTML += `
                    <div class="person-card">
                        <div class="person-card-header">
                            <div class="person-avatar">${i}</div>
                            <h4>${label}</h4>
                        </div>
                        <div class="person-fields">
                            <input type="text" id="personName_${i}" placeholder="Full Name" required style="margin:0;">
                            <input type="tel" id="personPhone_${i}" placeholder="Phone Number" required style="margin:0;">
                        </div>
                    </div>`;
            }
        }
    }
});

function updateProgress(stepNumber) {
    const steps = document.querySelectorAll('.step');
    const progressBar = document.querySelector('.progress-bar');
    const subtitle = document.getElementById('stepSubtitle');

    steps.forEach((step, index) => {
        if (index < stepNumber) step.classList.add('active');
        else step.classList.remove('active');
    });

    if (progressBar) {
        const totalSteps = steps.length;
        const percentage = totalSteps > 1 ? ((stepNumber - 1) / (totalSteps - 1)) * 100 : 100;
        progressBar.style.setProperty('--progress-width', `${percentage}%`);
        if (document.styleSheets.length > 0) {
            document.styleSheets[0].insertRule(`.progress-bar::before { width: ${percentage}%; }`, document.styleSheets[0].cssRules.length);
        }
    }
    if (subtitle) {
        if (stepNumber === 1) subtitle.innerText = "Step 1: Participants' Details";
        if (stepNumber === 2) subtitle.innerText = "Step 2: Emergency & Confirmation";
    }
}

function nextStep(currentStep) {
    const currentFormStep = document.getElementById(`step${currentStep}`);
    const requiredInputs = currentFormStep.querySelectorAll('input[required], select[required]');
    let isValid = true;

    requiredInputs.forEach(input => {
        if (!input.checkValidity()) {
            input.reportValidity();
            isValid = false;
        }
    });

    if (!isValid) return;

    // --- ADDITIONAL VALIDATION (DUPLICATE CHECK) FOR STEP 1 ---
    if (currentStep === 1) {
        const savedPersons = parseInt(localStorage.getItem("numberOfPersons")) || 1;
        const nameSet = new Set();
        const phoneSet = new Set();

        // Load past bookings from storage (global check)
        const pastBookings = JSON.parse(localStorage.getItem("pastBookings") || "[]");
        const pastNames = new Set(pastBookings.map(b => b.name.trim().toLowerCase()));
        const pastPhones = new Set(pastBookings.map(b => b.phone.trim()));

        for (let i = 1; i <= savedPersons; i++) {
            const nameEl = document.getElementById(`personName_${i}`);
            const phoneEl = document.getElementById(`personPhone_${i}`);
            const nameVal = nameEl ? nameEl.value.trim().toLowerCase() : "";
            const phoneVal = phoneEl ? phoneEl.value.trim() : "";

            // Internal duplicate check (within this group)
            if (nameSet.has(nameVal)) {
                alert(`Person ${i} has a duplicate name in this group. Please enter different persons.`);
                nameEl.focus();
                return;
            }
            if (phoneSet.has(phoneVal)) {
                alert(`Person ${i} has a duplicate phone number in this group. Please enter different persons.`);
                phoneEl.focus();
                return;
            }

            // Global check (against past registrations)
            if (pastNames.has(nameVal)) {
                alert(`Participant "${nameEl.name || nameEl.value}" is already registered for a class. Please enter a different person.`);
                nameEl.focus();
                return;
            }
            if (pastPhones.has(phoneVal)) {
                alert(`Phone number "${phoneVal}" is already used in a registration. Please enter a different person.`);
                phoneEl.focus();
                return;
            }

            if (nameVal) nameSet.add(nameVal);
            if (phoneVal) phoneSet.add(phoneVal);
        }
    }

    document.getElementById(`step${currentStep}`).classList.remove('active-step');
    const next = currentStep + 1;
    document.getElementById(`step${next}`).classList.add('active-step');
    updateProgress(next);
}

function prevStep(currentStep) {
    document.getElementById(`step${currentStep}`).classList.remove('active-step');
    const prev = currentStep - 1;
    document.getElementById(`step${prev}`).classList.add('active-step');
    updateProgress(prev);
}

function submitRegistration() {
    const waiver = document.getElementById("waiver");
    if (!waiver.checked) {
        alert("Please agree to the class rules before proceeding.");
        return;
    }

    // Collect all participants' names and phones (already validated in nextStep)
    const savedPersons = parseInt(localStorage.getItem("numberOfPersons")) || 1;
    const persons = [];

    for (let i = 1; i <= savedPersons; i++) {
        const nameEl = document.getElementById(`personName_${i}`);
        const phoneEl = document.getElementById(`personPhone_${i}`);
        persons.push({
            name: nameEl ? nameEl.value.trim() : "",
            phone: phoneEl ? phoneEl.value.trim() : ""
        });
    }

    localStorage.setItem("participants", JSON.stringify(persons));
    // Save primary person's name for backward compat
    if (persons.length > 0 && persons[0].name) {
        localStorage.setItem("userName", persons[0].name);
    }
    window.location.href = "summary.html";
}

/* =========================
   PAYMENT HELPERS
   ========================= */
document.addEventListener("input", (e) => {
    if (e.target.id === "expiry") {
        let val = e.target.value.replace(/\D/g, ""); // Remove non-digits
        if (val.length >= 2) {
            val = val.substring(0, 2) + "/" + val.substring(2, 4);
        }
        e.target.value = val.substring(0, 5); // Limit to 5 chars (MM/YY)
    }
    if (e.target.id === "cardNumber") {
        e.target.value = e.target.value.replace(/\D/g, "").substring(0, 16);
    }
});

function processPayment() {
    const name = document.getElementById("cardName").value;
    const card = document.getElementById("cardNumber").value;
    const exp = document.getElementById("expiry").value;
    const cvv = document.getElementById("cvv").value;

    const expRegex = /^(0[1-9]|1[0-2])\/\d{2}$/;

    if (name === "" || card.length < 16 || !expRegex.test(exp) || cvv.length < 3) {
        let errorMsg = "Please fill all payment details correctly.";
        if (exp !== "" && !expRegex.test(exp)) {
            errorMsg = "Invalid Expiry Date. Use MM/YY format.";
        }
        const errEl = document.getElementById("paymentError");
        if (errEl) {
            errEl.textContent = errorMsg;
            errEl.style.display = "block";
        }
        return;
    }
    document.getElementById("paymentError").style.display = "none";

    const btn = document.querySelector(".btn-pay");
    if (btn) {
        btn.innerText = "Processing...";
        btn.style.background = "#555";
        btn.disabled = true;
    }

    const element = document.getElementById('receiptArea');

    // Save these participants to "pastBookings" so they can't register again
    try {
        const currentParticipants = JSON.parse(localStorage.getItem("participants") || "[]");
        const pastBookings = JSON.parse(localStorage.getItem("pastBookings") || "[]");
        const updatedBookings = [...pastBookings, ...currentParticipants];
        localStorage.setItem("pastBookings", JSON.stringify(updatedBookings));
    } catch (e) { console.error("Could not save to history", e); }

    // PURE FORCE: Remove blur/shadows temporarily for the capture
    element.style.boxShadow = "none";
    element.style.border = "2px solid #000";
    
    const opt = {
        margin: [0.5, 0.5],
        filename: 'Serenity_Yoga_Receipt.pdf',
        image: { type: 'jpeg', quality: 1.0 },
        html2canvas: {
            scale: 4, 
            useCORS: true,
            letterRendering: true,
            scrollX: 0,
            scrollY: 0,
            logging: false,
            backgroundColor: '#ffffff' // Force solid white
        },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait', compress: false }
    };

    // Use a slightly longer delay to ensure the style "No Shadow" has applied
    setTimeout(() => {
        try {
            html2pdf().set(opt).from(element).save().then(() => {
                // Restore shadows for the UI after download
                element.style.boxShadow = "0 5px 15px #cccccc";
                window.location.href = "confirmation.html";
            }).catch((err) => {
                window.location.href = "confirmation.html";
            });
        } catch (err) {
            window.location.href = "confirmation.html";
        }
    }, 1200);
}


/* =========================
   ZEN ROOM BREATHING LOGIC
   ========================= */
document.addEventListener("DOMContentLoaded", () => {
    const breatheText = document.getElementById('breatheText');
    const breatheCircle = document.getElementById('breatheCircle');

    if (!breatheText || !breatheCircle) return;

    const totalTime = 8000;
    const breatheTime = 4000;

    function breathAnimation() {
        breatheText.innerText = "Inhale...";
        breatheCircle.className = "breathe-circle grow";

        setTimeout(() => {
            breatheText.innerText = "Exhale...";
            breatheCircle.className = "breathe-circle shrink";
        }, breatheTime);
    }

    breathAnimation();
    setInterval(breathAnimation, totalTime);
});