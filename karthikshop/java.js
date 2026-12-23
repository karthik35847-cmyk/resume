
// SELECT ELEMENTS

const form = document.getElementById("resumeForm");

const photo = document.getElementById("photo");

const profilePreview = document.getElementById("profilePreview");

const resumePhoto = document.getElementById("resumePhoto");

let photoURL = null;


// PROFILE PHOTO UPLOAD

photo.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please upload a valid image.");
        this.value = "";
        return;
    }

    if (file.size > 5 * 1024 * 1024) {
        alert("Image must be less than 5 MB.");
        this.value = "";
        return;
    }

    if (photoURL) {
        URL.revokeObjectURL(photoURL);
    }

    photoURL = URL.createObjectURL(file);

    profilePreview.src = photoURL;
    resumePhoto.src = photoURL;

});


// GET INPUT VALUE

function getValue(id) {
    return document.getElementById(id).value.trim();
}


// UPDATE RESUME TEXT

function setText(id, value, fallback) {

    document.getElementById(id).textContent =
        value || fallback;

}


// GENERATE RESUME

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = getValue("name");
    const title = getValue("title");
    const email = getValue("email");
    const phone = getValue("phone");
    const address = getValue("address");
    const linkedin = getValue("linkedin");

    const objective = getValue("objective");
    const education = getValue("education");
    const experience = getValue("experience");
    const skills = getValue("skills");
    const projects = getValue("projects");
    const certificates = getValue("certificates");


    // PERSONAL DETAILS

    setText("outName", name, "Your Name");

    setText("outTitle", title, "Professional Title");

    const contact = [email, phone, address]
        .filter(Boolean)
        .join(" | ");

    setText("outContact", contact, "Contact Information");

    setText("outLink", linkedin, "");


    // RESUME SECTIONS

    setText("outObjective", objective, "Not provided");

    setText("outEducation", education, "Not provided");

    setText("outExperience", experience, "Not provided");

    setText("outProjects", projects, "Not provided");

    setText("outCertificates", certificates, "Not provided");


    // SKILLS

    const skillBox = document.getElementById("outSkills");

    skillBox.replaceChildren();

    const skillArray = skills
        .split(",")
        .map(skill => skill.trim())
        .filter(Boolean);

    if (skillArray.length === 0) {

        const span = document.createElement("span");
        span.textContent = "Not provided";
        skillBox.appendChild(span);

    } else {

        skillArray.forEach(skill => {

            const span = document.createElement("span");

            span.textContent = skill;

            skillBox.appendChild(span);

        });

    }


    // ANIMATION

    const resume = document.getElementById("resume");

    resume.style.animation = "none";

    void resume.offsetWidth;

    resume.style.animation = "fadeIn .7s ease";


    // SUCCESS MESSAGE

    alert("Your resume has been generated successfully!");

    document.getElementById("preview").scrollIntoView({
        behavior: "smooth"
    });

});


// DOWNLOAD / PRINT RESUME

function downloadResume() {

    window.print();

}


// RESET FORM

form.addEventListener("reset", function () {

    setTimeout(() => {

        profilePreview.src =
            "https://placehold.co/120x120/eaf0f8/102747?text=PHOTO";

        resumePhoto.src =
            "https://placehold.co/120x120/eaf0f8/102747?text=PHOTO";

        if (photoURL) {
            URL.revokeObjectURL(photoURL);
            photoURL = null;
        }

        setText("outName", "Your Name", "");
        setText("outTitle", "Professional Title", "");
        setText("outContact", "Email | Phone | Address", "");
        setText("outLink", "", "");
        setText("outObjective", "Your career objective appears here.", "");
        setText("outEducation", "Your education details appear here.", "");
        setText("outExperience", "Your experience appears here.", "");
        setText("outProjects", "Your projects appear here.", "");
        setText("outCertificates", "Your achievements appear here.", "");

        const skillBox = document.getElementById("outSkills");
        skillBox.replaceChildren();

        const span = document.createElement("span");
        span.textContent = "Your skills";
        skillBox.appendChild(span);

    }, 0);

});


// CONSOLE MESSAGE

console.log("ResumePro website is ready!");
