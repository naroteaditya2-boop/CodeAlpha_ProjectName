async function translateText() {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("sourceLang").value;
    const target = document.getElementById("targetLang").value;

    if (!text.trim()) {
        alert("Please enter text");
        return;
    }

    try {

        const response = await fetch(
            "https://deep-translate1.p.rapidapi.com/language/translate/v2",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-RapidAPI-Key": "3fe1f3fdf4msh61284a806bd13f9p14dc22jsn13fc7ca965ab",
                    "X-RapidAPI-Host": "deep-translate1.p.rapidapi.com"
                },
                body: JSON.stringify({
                    q: text,
                    source: source,
                    target: target
                })
            }
        );

        const data = await response.json();

        document.getElementById("translatedText").innerText =
            data.data.translations.translatedText;

    } catch (error) {
        console.error(error);
        alert("Translation failed!");
    }
}
function copyText() {

    const translated =
        document.getElementById("translatedText").innerText;

    navigator.clipboard.writeText(translated);

    alert("Copied to clipboard!");
}

function speakText() {

    const text =
        document.getElementById("translatedText").innerText;

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang =
        document.getElementById("targetLang").value;

    window.speechSynthesis.speak(speech);
}
