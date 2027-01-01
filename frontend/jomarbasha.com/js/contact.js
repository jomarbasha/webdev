

function expandMenu() {

    menuExpanderButton = document.getElementById("mobileNav");
    menuButtonsContainer = document.getElementById("mobileNavButtons");
    menuButtonsContainerHeight = getComputedStyle(menuButtonsContainer).height

    mobileNavWrapperParent = document.getElementById("mobileNavWrapper")
    mobileMenuDividerObject = document.getElementById("mobileMenuDivider")


    if (menuButtonsContainerHeight == "0px") {
        mobileNavWrapperParent.style.display = "block"
        menuButtonsContainer.style.overflow = "visible"
        const forceDelay = menuButtonsContainer.offsetHeight
        menuButtonsContainer.style.height = "115px"
        mobileMenuDividerObject.style.display = "block"

        //

    } else {
        menuButtonsContainer.style.height = "0px"
        setTimeout(() => {
            mobileMenuDividerObject.style.display = "none"
            menuButtonsContainer.style.overflow = "hidden"
            mobileNavWrapperParent.style.display = "none"
        }, 156)
    }
}



const button1 = document.getElementById("mobileNav");


button1.addEventListener('click', () => {
    expandMenu()
}
)


const contactFormSubmissionTrigger = document.getElementById("contactFormSubmitButton");

contactFormSubmissionTrigger.addEventListener('SubmitEvent', async (event) => {
    event.preventDefault;
    const responseFromPHPMailer = await fetch("../../../backend/php/contact.php", {
        method: "post", body: FormData("contactForm")
    }
    )
    const messageFromPHPMailer = await responseFromPHPMailer.text
}