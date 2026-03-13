// alert 18+
let age = prompt("Enter your grade for the assignment (0-6):");
age = Number(age);

if (age === 6) {
    alert("Grade accepted");
    // Show page content
    document.body.style.display = "block";
} else {
    alert("Access denied");

    // Clear entire page and show deny message
    document.documentElement.innerHTML = "<h1>Low grade.</h1>";

    // Style the page
    document.body.style.display = "flex";
    document.body.style.justifyContent = "center";
    document.body.style.alignItems = "center";
    document.body.style.margin = "0";
    document.body.style.height = "100vh";
    document.body.style.backgroundColor = "#5f5c5c";

    const h1 = document.querySelector("h1");
    h1.style.color = "white";
    h1.style.fontSize = "48px";

    throw new Error("User blocked");
}