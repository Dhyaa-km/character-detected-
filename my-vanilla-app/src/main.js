function classifyContent(char){
    
    if (!char || char.length === 0) {
        return {
            type: "awaiting input...",
            display : ""
        };
    }

    const c = char[0];
    const lowerChar = c.toLowerCase();

    const alpha = /^[a-z]$/.test(lowerChar);

    if (alpha) {
        const vowel = new Set(["a", "e", "i", "o", "u", "y"]);

        if (vowel.has(lowerChar)) {
            return {
                type: "that's a vowel",
                display: c 
            };
        } else {
            return {
                type: "that's a consonant",
                display: c 
            };
        }
    }

    return {
        type: "that's not a character",
        display: c 
    };
}


let input = document.getElementById("inpt");
let result = document.getElementById("result");
let statuResult = document.getElementById("status");

function displayChar(value) {
    let char = value.slice(0, 1);
    input.value = char;

    const classification = classifyContent(char);

    result.value = classification.display;
    statuResult.textContent = classification.type;   
}
