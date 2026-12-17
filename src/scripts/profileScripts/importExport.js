document.addEventListener("DOMContentLoaded", () => {
    const importButton = document.getElementById("import");
    const importInput = document.getElementById("import-file");
    const exportButton = document.getElementById("export");

    //Export
    exportButton.addEventListener("click", () => {
        const events = localStorage.getItem("events");
    
        if (!events) {
        alert("No events found in localStorage to export.");
        return;
        }
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(events);
    
        const link = document.createElement("a");
        link.href = dataUri;
        link.download = "events.json";
        link.click();
    });
    

    //Import
    importButton.addEventListener("click", (e) => {
        e.preventDefault();
        console.log("imported");
        const file = importInput.files[0];
        if (!file) {
            alert("Please select a file to import.");
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
            const parsed = JSON.parse(event.target.result);
            localStorage.setItem("events", JSON.stringify(parsed));
            alert("Events imported successfully.");
            } catch (err) {
            console.error("Invalid JSON:", err);
            alert("Failed to import: Invalid JSON format.");
            }
        };

        reader.readAsText(file);
    });
});
