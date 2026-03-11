function validateName() {
    let yourName = document.forms["your-name"]["name"].value;
    document.forms["your-name"]["name"].value = yourName.trim();
    if (yourName.trim() === "") {
        alert("Name is empty! Please enter a valid name");
        return false;
    }

    return true;
}