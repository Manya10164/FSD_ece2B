
async function searchWord() {

    let word = document.getElementById("word").value;
    let result = document.getElementById("result");

    if (word === "") {
        result.innerHTML = "Please enter a word!";
        return;
    }

    result.innerHTML = "Loading...";

    try {
        let response = await fetch(
            "https://api.dictionaryapi.dev/api/v2/entries/en/" + word
        );

        if (!response.ok) {
            throw new Error("Word not found!");
        }

        let data = await response.json();

        let meaning = data[0].meanings[0];
        let definition = meaning.definitions[0];

        result.innerHTML = `
            <h2>${data[0].word}</h2>
            <p><b>Pronunciation:</b> ${data[0].phonetic || "N/A"}</p>
            <p><b>Part of Speech:</b> ${meaning.partOfSpeech}</p>
            <p><b>Meaning:</b> ${definition.definition}</p>
            <p><b>Example:</b> ${definition.example || "Not available"}</p>
        `;

    } catch (error) {
        result.innerHTML = "Word not found!";
    }
}
