/* =========================================
   ТІЛ АУЫСТЫРУ
========================================= */

const languageButtons = document.querySelectorAll(
    ".language-button"
);

const translatedElements = document.querySelectorAll(
    "[data-kz][data-ru]"
);

const translatedPlaceholders = document.querySelectorAll(
    "[data-placeholder-kz][data-placeholder-ru]"
);


/* =========================================
   ТІЛДІ ӨЗГЕРТУ ФУНКЦИЯСЫ
========================================= */

function changeLanguage(language) {

    translatedElements.forEach((element) => {

        const translation = element.dataset[language];

        if (translation) {
            element.textContent = translation;
        }

    });


    translatedPlaceholders.forEach((element) => {

        const placeholder =
            language === "kz"
                ? element.dataset.placeholderKz
                : element.dataset.placeholderRu;

        element.placeholder = placeholder;

    });


    languageButtons.forEach((button) => {

        button.classList.remove("active");

        if (button.dataset.language === language) {
            button.classList.add("active");
        }

    });


    document.documentElement.lang =
        language === "kz" ? "kk" : "ru";


    localStorage.setItem(
        "selectedLanguage",
        language
    );

}


/* =========================================
   ТІЛ БАТЫРМАЛАРЫ
========================================= */

languageButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedLanguage =
            button.dataset.language;

        changeLanguage(selectedLanguage);

    });

});


/* =========================================
   САҚТАЛҒАН ТІЛДІ АШУ
========================================= */

const savedLanguage =
    localStorage.getItem("selectedLanguage") || "kz";

changeLanguage(savedLanguage);
/* =========================================
   МОБИЛЬДІ МӘЗІР
========================================= */

const mobileMenuButton =
    document.getElementById("mobileMenuButton");

const navigation =
    document.getElementById("navigation");


mobileMenuButton.addEventListener("click", () => {

    navigation.classList.toggle("show");

    document.body.classList.toggle("menu-open");


    if (navigation.classList.contains("show")) {

        mobileMenuButton.textContent = "✕";

        mobileMenuButton.setAttribute(
            "aria-label",
            "Мәзірді жабу"
        );

    } else {

        mobileMenuButton.textContent = "☰";

        mobileMenuButton.setAttribute(
            "aria-label",
            "Мәзірді ашу"
        );

    }

});


/* =========================================
   МӘЗІР СІЛТЕМЕСІН БАСҚАНДА ЖАБУ
========================================= */

const navigationLinks =
    navigation.querySelectorAll("a");


navigationLinks.forEach((link) => {

    link.addEventListener("click", () => {

        navigation.classList.remove("show");

        document.body.classList.remove("menu-open");

        mobileMenuButton.textContent = "☰";

    });

});


/* =========================================
   HEADER SCROLL ӘСЕРІ
========================================= */

const header =
    document.querySelector(".header");


window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

});
/* =========================================
   ЖАЗЫЛУ ФОРМАСЫ
========================================= */

const bookingForm =
    document.getElementById("bookingForm");

const successMessage =
    document.getElementById("successMessage");

const closeSuccessMessage =
    document.getElementById("closeSuccessMessage");

const bookingDate =
    document.getElementById("bookingDate");


/* =========================================
   ӨТКЕН КҮНДЕРДІ ТАҢДАУҒА ТЫЙЫМ САЛУ
========================================= */

const today = new Date();

const currentYear = today.getFullYear();

const currentMonth = String(
    today.getMonth() + 1
).padStart(2, "0");

const currentDay = String(
    today.getDate()
).padStart(2, "0");

bookingDate.min =
    `${currentYear}-${currentMonth}-${currentDay}`;


/* =========================================
   ФОРМАНЫ ЖІБЕРУ
========================================= */

bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const clientName =
        document.getElementById("clientName").value.trim();

    const clientPhone =
        document.getElementById("clientPhone").value.trim();

    const selectedService =
        document.getElementById("serviceSelect").value;

    const selectedMaster =
        document.getElementById("masterSelect").value;

    const selectedDate =
        document.getElementById("bookingDate").value;

    const selectedTime =
        document.getElementById("bookingTime").value;


    if (
        clientName === "" ||
        clientPhone === "" ||
        selectedService === "" ||
        selectedMaster === "" ||
        selectedDate === "" ||
        selectedTime === ""
    ) {

        const currentLanguage =
            document.documentElement.lang;

        alert(
            currentLanguage === "ru"
                ? "Пожалуйста, заполните все обязательные поля."
                : "Барлық міндетті жолдарды толтырыңыз."
        );

        return;
    }


    successMessage.classList.add("show");

    document.body.style.overflow = "hidden";

    bookingForm.reset();

});


/* =========================================
   ХАБАРЛАМАНЫ ЖАБУ
========================================= */

closeSuccessMessage.addEventListener("click", () => {

    successMessage.classList.remove("show");

    document.body.style.overflow = "";

});


/* =========================================
   БОС ЖЕРДІ БАСҚАНДА ЖАБУ
========================================= */

successMessage.addEventListener("click", (event) => {

    if (event.target === successMessage) {

        successMessage.classList.remove("show");

        document.body.style.overflow = "";

    }

});
/* =========================================
   ҚЫЗМЕТ КАРТОЧКАСЫНАН ЖАЗЫЛУ
========================================= */

const serviceBookingButtons =
    document.querySelectorAll(".service-booking-button");

const serviceSelect =
    document.getElementById("serviceSelect");

const bookingSection =
    document.getElementById("booking");


serviceBookingButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedService =
            button.dataset.service;

        serviceSelect.value = selectedService;

        bookingSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================
   ШЕБЕР КАРТОЧКАСЫНАН ЖАЗЫЛУ
========================================= */

const masterBookingButtons =
    document.querySelectorAll(".master-booking-button");

const masterSelect =
    document.getElementById("masterSelect");


masterBookingButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedMaster =
            button.dataset.master;

        masterSelect.value = selectedMaster;

        bookingSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});
/* =========================================
   ФОРМАНЫ ЖІБЕРУ ЖӘНЕ ЖАЗЫЛУДЫ САҚТАУ
========================================= */

bookingForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const clientName =
        document.getElementById("clientName").value.trim();

    const clientPhone =
        document.getElementById("clientPhone").value.trim();

    const selectedService =
        document.getElementById("serviceSelect").value;

    const selectedMaster =
        document.getElementById("masterSelect").value;

    const selectedDate =
        document.getElementById("bookingDate").value;

    const selectedTime =
        document.getElementById("bookingTime").value;

    const clientComment =
        document.getElementById("clientComment").value.trim();


    if (
        clientName === "" ||
        clientPhone === "" ||
        selectedService === "" ||
        selectedMaster === "" ||
        selectedDate === "" ||
        selectedTime === ""
    ) {

        const currentLanguage =
            document.documentElement.lang;

        alert(
            currentLanguage === "ru"
                ? "Пожалуйста, заполните все обязательные поля."
                : "Барлық міндетті жолдарды толтырыңыз."
        );

        return;
    }

/* =========================================
   БОС УАҚЫТТЫ ТЕКСЕРУ
========================================= */

const existingBookings =
    JSON.parse(
        localStorage.getItem("salonBookings")
    ) || [];


const timeIsBusy =
    existingBookings.some((booking) => {

        return (
            booking.master === selectedMaster &&
            booking.date === selectedDate &&
            booking.time === selectedTime &&
            booking.status !== "cancelled"
        );

    });


if (timeIsBusy) {

    const currentLanguage =
        document.documentElement.lang;

    alert(
        currentLanguage === "ru"
            ? "Это время уже занято. Выберите другое время."
            : "Бұл уақыт бос емес. Басқа уақытты таңдаңыз."
    );

    return;
}
    const newBooking = {

        id: Date.now(),

        clientName: clientName,

        clientPhone: clientPhone,

        service: selectedService,

        master: selectedMaster,

        date: selectedDate,

        time: selectedTime,

        comment: clientComment,

        status: "new",

        createdAt: new Date().toLocaleString()

    };


    const savedBookings =
        JSON.parse(
            localStorage.getItem("salonBookings")
        ) || [];


    savedBookings.push(newBooking);


    localStorage.setItem(
        "salonBookings",
        JSON.stringify(savedBookings)
    );


    successMessage.classList.add("show");

    document.body.style.overflow = "hidden";

    bookingForm.reset();

    bookingDate.min =
        `${currentYear}-${currentMonth}-${currentDay}`;

});
/* =========================================
   БӨЛІМДЕРДІҢ АШЫЛУ АНИМАЦИЯСЫ
========================================= */

const revealElements = document.querySelectorAll(
    `
    .section-title,
    .service-card,
    .master-card,
    .booking-content,
    .booking-form,
    .about-image,
    .about-content,
    .contact-info,
    .contact-map
    `
);


revealElements.forEach((element, index) => {

    element.classList.add("reveal");


    if (index % 3 === 1) {
        element.classList.add("reveal-delay-1");
    }


    if (index % 3 === 2) {
        element.classList.add("reveal-delay-2");
    }

});


const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


revealElements.forEach((element) => {

    revealObserver.observe(element);

});
/* =========================================
   СУРЕТ ЖҮКТЕЛМЕСЕ — ҚАТЕ БЕЛГІСІН ЖАСЫРУ
========================================= */

const siteImages = document.querySelectorAll("img");

siteImages.forEach((image) => {

    image.addEventListener("error", () => {

        image.style.display = "none";

        const imageContainer = image.parentElement;

        if (imageContainer) {
            imageContainer.classList.add("image-not-found");
        }

    });

});
/* =========================================
   ТЕЛЕФОН НӨМІРІН АВТОМАТТЫ ФОРМАТТАУ
========================================= */

const clientPhoneInput =
    document.getElementById("clientPhone");


clientPhoneInput.addEventListener("input", () => {

    let numbers =
        clientPhoneInput.value.replace(/\D/g, "");


    if (numbers.startsWith("8")) {
        numbers = "7" + numbers.slice(1);
    }


    if (!numbers.startsWith("7")) {
        numbers = "7" + numbers;
    }


    numbers = numbers.slice(0, 11);


    let formattedPhone = "+7";


    if (numbers.length > 1) {
        formattedPhone += " " + numbers.slice(1, 4);
    }


    if (numbers.length > 4) {
        formattedPhone += " " + numbers.slice(4, 7);
    }


    if (numbers.length > 7) {
        formattedPhone += " " + numbers.slice(7, 9);
    }


    if (numbers.length > 9) {
        formattedPhone += " " + numbers.slice(9, 11);
    }


    clientPhoneInput.value = formattedPhone;

});
/* =========================================
   БОС УАҚЫТТАРДЫ АВТОМАТТЫ ЖАҢАРТУ
========================================= */

const bookingTimeSelect =
    document.getElementById("bookingTime");


function updateAvailableTimes() {

    const selectedMaster =
        masterSelect.value;

    const selectedDate =
        bookingDate.value;


    const savedBookings =
        JSON.parse(
            localStorage.getItem("salonBookings")
        ) || [];


    const timeOptions =
        bookingTimeSelect.querySelectorAll(
            "option[value]:not([value=''])"
        );


    timeOptions.forEach((option) => {

        const timeIsBusy =
            savedBookings.some((booking) => {

                return (
                    booking.master === selectedMaster &&
                    booking.date === selectedDate &&
                    booking.time === option.value &&
                    booking.status !== "cancelled"
                );

            });


        option.disabled = timeIsBusy;


        if (timeIsBusy) {

            option.textContent =
                `${option.value} — бос емес`;

        } else {

            option.textContent =
                option.value;

        }

    });


    if (
        bookingTimeSelect.selectedOptions[0]?.disabled
    ) {

        bookingTimeSelect.value = "";

    }

}


/* ШЕБЕР НЕМЕСЕ КҮН ӨЗГЕРГЕНДЕ */

masterSelect.addEventListener(
    "change",
    updateAvailableTimes
);


bookingDate.addEventListener(
    "change",
    updateAvailableTimes
);