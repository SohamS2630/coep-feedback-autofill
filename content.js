
window.fillFeedback = function(selectedRating) {

    // Find all teacher rating dropdowns
    const dropdowns = document.querySelectorAll(
        "select.FeedBackRatingID"
    );

    // Check whether dropdowns exist
    if (dropdowns.length === 0) {
        alert("No feedback rating dropdowns found!");
        return;
    }

    // Fill every dropdown
    dropdowns.forEach((dropdown) => {

        dropdown.value = selectedRating;

        // Notify the website about the change
        dropdown.dispatchEvent(
            new Event("change", { bubbles: true })
        );

    });

    alert(
        dropdowns.length + " feedback fields filled successfully!"
    );

};
