
document.getElementById("autofill").addEventListener("click", async () => {
    const rating = document.getElementById("rating").value;

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true
    });

    const results = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (selectedRating)=>{
            const dropdowns = document.querySelectorAll(
                "select.FeedBackRatingID"
            );

            let filled = 0;

            dropdowns.forEach((dropdown) => {

                const optionExists = Array.from(dropdown.options)
                    .some(option => option.value === selectedRating);

                if (optionExists && !dropdown.disabled) {
                    dropdown.value = selectedRating;

                    dropdown.dispatchEvent(
                        new Event("input", { bubbles: true })
                    );

                    dropdown.dispatchEvent(
                        new Event("change", { bubbles: true })
                    );

                    filled++;
                }
            });

            return {
                total: dropdowns.length,
                filled: filled
            };
        },
        args: [rating]
    });

    const result = results[0].result;

    alert(
        `Found ${result.total} dropdowns.\n` +
        `Successfully filled: ${result.filled}`
    );
    window.close();

});
