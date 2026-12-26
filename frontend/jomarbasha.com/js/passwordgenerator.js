function discoverRadio() {
    howPwdGen = document.querySelector('input[name="pwdGenRadioGroup"]:checked')
    modePwdGen = howPwdGen.value

    if (modePwdGen === 'passphrase') {
        generatePassphrase()
    } else {
        generatePassword()
    }
}


async function generatePassphrase() {
    wordlistContainer = await fetch("../data/english-wordlist.txt")
    wordlistText = await wordlistContainer.text();
    wordlistArray = wordlistText.split("\n")
    /*console.log("passphrase executing")
      console.log(wordlistText.charCodeAt(9))
      console.log(wordlistText.slice(0, 20))
      console.log(wordlistArray.slice(0,4)) */




    finalPwdGenArray = new Array(4)

    finalPwdGenArray.forEach((slot, index, arr) => {

        translatedRandomWord = 

            arr[index] = translatedRandomWord

        generateRandomIndexArray()

    });




}

function getRandomInt(min, max) {
    range = max - min + 1;
    array = new Uint32Array(1);
    crypto.getRandomValues(array);

    return min + (array[0] % range);
}

function generateRandomIndexArray() {

    pwdGenIndexesArray = new Uint32Array(4)

    pwdGenIndexesArray.forEach((num, index, arr) => {
        arr[index] = getRandomInt(0, 25322)
    });
    console.log(pwdGenIndexesArray)
}

function translateRandDigitToRandWord() {

}


function generatePassword() {

}

discoverRadio()


