

//let cleanmode = "something"



inputBox = document.getElementById("rmvlnbrksinput")
outputBox = document.getElementById("rmvlnbrksoutput")


function processRemoval() {

    howrmv = document.querySelector('input[name="how"]:checked')
    mode = howrmv.value


    if (mode === 'removeAll') {
        textModifyFull()

    } else {
        textModifyPreservePara()

    }

}

function textModifyFull() {
    currentInput = inputBox.value
    postRemovalResult = currentInput.replaceAll("\n", " ")
    outputBox.value = postRemovalResult
}

function textModifyPreservePara() {
    currentInput = inputBox.value
    lineArray = currentInput.split("\n")
    wordCountArray = []

    lineArray.forEach(line => {
        wordArray = line.split(" ")
        count = wordArray.length
        wordCountArray.push(count)
    });

    sumOfWordCountsAcrossLines = wordCountArray.reduce(
        (accumulator, currentValue) => accumulator + currentValue
    )

    avgWordCountUnrounded = sumOfWordCountsAcrossLines / wordCountArray.length
    avgWordCountRounded = Math.round((avgWordCountUnrounded + Number.EPSILON) * 10) / 10

    lineArray.forEach((line, index) => {
        wordArray = line.split(" ")
        wordArrayLength = wordArray.length
        cutOffUnrounded = 0.6 * avgWordCountRounded
        cutOffRounded = Math.round((cutOffUnrounded + Number.EPSILON) * 1) / 1

        if (wordArrayLength < cutOffRounded) {
            lineArray[index] = line + "\n\n"
        }
    });

    postParagraphLinebreakInsertionResult = lineArray.join(" ")

    //the below regex is a negative lookbehind + negative lookahead, nifty
    postRemovalResult = postParagraphLinebreakInsertionResult.replaceAll(/(?<!\n)\n(?!\n)/gm, " ")
    outputBox.value = postRemovalResult
}

function optionalHeadFootEliminator() {
    headerElement = document.getElementById("repeating-header")
    footerElement = document.getElementById("repeating-footer")
    header = headerElement.value
    footer = footerElement.value
    currentOutput = outputBox.value
    newOutput = currentOutput

    if (header) {

        newOutput = currentOutput.replaceAll(header, " ")
        outputBox.value = newOutput
    }
    if (footer) {
        newOutput = newOutput.replaceAll(footer, " ")
        outputBox.value = newOutput
    }


}


async function writeTextToClip() {

    payload = outputbox.value

    try {
        await navigator.clipboard.writeText(payload)
    } catch (error) {
        console.error(error.message);
    }

}



const button1 = document.getElementById("triggerlnbrkrmv");

//button1.addEventListener('click', function () {processRemoval(jsrmvlnbrksinput); pasteOutput();});

button1.addEventListener('click', () => {
    processRemoval()
}
)


const button2 = document.getElementById("triggersendtoclipboard");

button2.addEventListener('click', () => {
    writeTextToClip()
}
)

const button3 = document.getElementById("trigger-headfoot-removal");

button3.addEventListener('click', () => {
    optionalHeadFootEliminator()
}
)