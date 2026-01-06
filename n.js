const url = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const result = document.getElementsByClassName("result")[0];
const btn = document.getElementById("search-button");
const sound = document.querySelector("#sound");


btn.addEventListener("click", () => {
    const inp = document.getElementById("search").value;

    fetch(`${url}${inp}`)
        .then(response => response.json())
        .then(data => {

            result.innerHTML = `
                <div class="word">
                    <h3>${inp}</h3>
                    <button onclick="playSound()">
                        <i class="fas fa-volume-up"></i>
                    </button>
                </div>

                <div class="details">
                    <p>${data[0].meanings[0].partOfSpeech}</p>
                    <p>/${data[0].phonetic || ""}/</p>
                </div>

                <p class="word-meaning">
                    ${data[0].meanings[0].definitions[0].definition}
                </p>

                <p class="word-example">
                    ${data[0].meanings[0].definitions[0].example || ""}
                </p>
            `;

            // set pronunciation audio
            sound.src = data[0].phonetics.find(p => p.audio)?.audio || "";
        })
        .catch(() => {
            result.innerHTML = `<p>Word not found ❌</p>`;
        });
});

function playSound() {
    if (sound.src) {
        sound.play();
    }
}
