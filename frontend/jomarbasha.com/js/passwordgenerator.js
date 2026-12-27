

outputBox = document.getElementById("pwdGenTextArea")


function generateAsPerRadio() {
    howPwdGen = document.querySelector('input[name="pwdGenRadioGroup"]:checked')
    modePwdGen = howPwdGen.value

    if (modePwdGen === 'passphrase') {
        generatePassphrase()
    } else {
        generateRandomString(24)
    }
}

async function generatePassphrase() {
    const wordListArray = await generateWordListArray()
    const pwdGenIndexesArray = Array.from(generateRandomIndexArray())
    const finalPwdGenArray = pwdGenIndexesArray.map((randDigit) => {
        return translateRandDigitToRandWord(randDigit, wordListArray)
    })
    finalPassphrase = convertFinalArrayToFinalString(finalPwdGenArray)
    outputBox.value = finalPassphrase
}

function convertFinalArrayToFinalString(finalPwdGenArray) {
    const titleCased = finalPwdGenArray.map(word => word.charAt(0).toUpperCase() + word.slice(1))
    dashedString = titleCased.join("-")
    randInteger = Math.floor(Math.random() * ((9 - 1 + 1)))
    finalDashedString = dashedString + randInteger
    return finalDashedString
}

function generateRandomIndexArray() {

    pwdGenIndexesArray = new Uint32Array(4)

    pwdGenIndexesArray.forEach((num, index, arr) => {
        arr[index] = getRandomInt(0, 25322)
    });
    return pwdGenIndexesArray
}



function getRandomInt(min, max) {
    range = max - min + 1;
    array = new Uint32Array(1);
    crypto.getRandomValues(array);

    return min + (array[0] % range);
}

function translateRandDigitToRandWord(randDigit, wordListArray) {
    randWord = wordListArray.at(randDigit)
    return randWord
}


async function generateWordListArray() {
    wordListContainer = await fetch("../data/english-wordlist.txt")
    wordListText = await wordListContainer.text();
    wordListArray = wordListText.split("\n")
    return wordListArray

}


function generateRandomString(length) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"
    let result = ""

    for (let i = 0; i < length; i++) {
        const randIndex = getRandomInt(0, 69)
        const randChar = chars[randIndex]
        result += randChar
    }
    outputBox.value = result
}



async function writeTextToClip() {
    outputBox = document.getElementById("pwdGenTextArea")

    finalDashedString = outputBox.value

    try {
        await navigator.clipboard.writeText(finalDashedString)
    } catch (error) {
        console.error(error.message);
    }
}


const button1 = document.getElementById("triggerSendToClipboard");

button1.addEventListener('click', () => {
    writeTextToClip()
}
)


const button2 = document.getElementById("triggerGenerate");

button2.addEventListener('click', () => {
    generateAsPerRadio()
}
)
