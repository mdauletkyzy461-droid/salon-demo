/* =========================================
   АДМИН ПАНЕЛЬДІ ҚОРҒАУ
========================================= */

const adminIsLoggedIn =
    localStorage.getItem("adminLoggedIn");

if (adminIsLoggedIn !== "true") {

    window.location.href = "login.html";

}


/* =========================================
   АДМИННЕН ШЫҒУ
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const adminLogoutButton =
        document.getElementById("adminLogoutButton");

    if (!adminLogoutButton) {
        return;
    }

    adminLogoutButton.addEventListener("click", () => {

        const logoutConfirmed = confirm(
            "Аккаунттан шыққыңыз келе ме?"
        );

        if (!logoutConfirmed) {
            return;
        }

        localStorage.removeItem("adminLoggedIn");

        window.location.href = "login.html";

    });

});/* =========================================
   ADMIN ЭЛЕМЕНТТЕРІ
========================================= */

const bookingsTableBody =
    document.getElementById("bookingsTableBody");

const emptyBookings =
    document.getElementById("emptyBookings");

const totalBookingsElement =
    document.getElementById("totalBookings");

const newBookingsElement =
    document.getElementById("newBookings");

const confirmedBookingsElement =
    document.getElementById("confirmedBookings");

const cancelledBookingsElement =
    document.getElementById("cancelledBookings");

const visibleBookingsCount =
    document.getElementById("visibleBookingsCount");

const bookingSearch =
    document.getElementById("bookingSearch");

const statusFilter =
    document.getElementById("statusFilter");

const dateFilter =
    document.getElementById("dateFilter");

const clearFilters =
    document.getElementById("clearFilters");

const refreshBookings =
    document.getElementById("refreshBookings");

const adminDate =
    document.getElementById("adminDate");


/* =========================================
   МОДАЛЬ ТЕРЕЗЕ ЭЛЕМЕНТТЕРІ
========================================= */

const bookingModal =
    document.getElementById("bookingModal");

const closeBookingModal =
    document.getElementById("closeBookingModal");

const modalClientName =
    document.getElementById("modalClientName");

const modalClientPhone =
    document.getElementById("modalClientPhone");

const modalService =
    document.getElementById("modalService");

const modalMaster =
    document.getElementById("modalMaster");

const modalDate =
    document.getElementById("modalDate");

const modalTime =
    document.getElementById("modalTime");

const modalComment =
    document.getElementById("modalComment");

const modalStatusSelect =
    document.getElementById("modalStatusSelect");

const saveBookingStatus =
    document.getElementById("saveBookingStatus");

const deleteBooking =
    document.getElementById("deleteBooking");


/* =========================================
   НЕГІЗГІ АЙНЫМАЛЫЛАР
========================================= */

let bookings = [];

let selectedBookingId = null;


/* =========================================
   БҮГІНГІ КҮНДІ КӨРСЕТУ
========================================= */

const currentDate = new Date();

adminDate.textContent =
    currentDate.toLocaleDateString("kk-KZ", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });


/* =========================================
   ЖАЗЫЛУЛАРДЫ БРАУЗЕРДЕН АЛУ
========================================= */

function loadBookings() {

    const savedBookings =
        localStorage.getItem("salonBookings");

    bookings = savedBookings
        ? JSON.parse(savedBookings)
        : [];

}
/* =========================================
   МӘРТЕБЕ АТАУЫН АЛУ
========================================= */

function getStatusText(status) {

    const statusNames = {
        new: "Жаңа",
        confirmed: "Расталған",
        completed: "Аяқталған",
        cancelled: "Бас тартылған"
    };

    return statusNames[status] || "Белгісіз";

}


/* =========================================
   МӘРТЕБЕ CSS КЛАСЫН АЛУ
========================================= */

function getStatusClass(status) {

    const statusClasses = {
        new: "status-new",
        confirmed: "status-confirmed",
        completed: "status-completed",
        cancelled: "status-cancelled"
    };

    return statusClasses[status] || "status-new";

}


/* =========================================
   КҮНДІ ӘДЕМІ КӨРСЕТУ
========================================= */

function formatBookingDate(dateValue) {

    if (!dateValue) {
        return "Күні көрсетілмеген";
    }

    const date = new Date(`${dateValue}T00:00:00`);

    return date.toLocaleDateString("kk-KZ", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}


/* =========================================
   СТАТИСТИКАНЫ ЖАҢАРТУ
========================================= */

function updateStatistics() {

    const totalCount = bookings.length;

    const newCount = bookings.filter(
        (booking) => booking.status === "new"
    ).length;

    const confirmedCount = bookings.filter(
        (booking) => booking.status === "confirmed"
    ).length;

    const cancelledCount = bookings.filter(
        (booking) => booking.status === "cancelled"
    ).length;


    totalBookingsElement.textContent =
        totalCount;

    newBookingsElement.textContent =
        newCount;

    confirmedBookingsElement.textContent =
        confirmedCount;

    cancelledBookingsElement.textContent =
        cancelledCount;

}
/* =========================================
   ҚАУІПСІЗ МӘТІН ШЫҒАРУ
========================================= */

function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = String(value || "");

    return element.innerHTML;

}


/* =========================================
   ЖАЗЫЛУЛАРДЫ СҮЗГІЛЕУ
========================================= */

function getFilteredBookings() {

    const searchValue =
        bookingSearch.value.trim().toLowerCase();

    const selectedStatus =
        statusFilter.value;

    const selectedDate =
        dateFilter.value;


    return bookings.filter((booking) => {

        const clientName =
            String(booking.clientName || "").toLowerCase();

        const clientPhone =
            String(booking.clientPhone || "").toLowerCase();


        const matchesSearch =
            clientName.includes(searchValue) ||
            clientPhone.includes(searchValue);


        const matchesStatus =
            selectedStatus === "all" ||
            booking.status === selectedStatus;


        const matchesDate =
            selectedDate === "" ||
            booking.date === selectedDate;


        return (
            matchesSearch &&
            matchesStatus &&
            matchesDate
        );

    });

}


/* =========================================
   ЖАЗЫЛУЛАРДЫ КЕСТЕГЕ ШЫҒАРУ
========================================= */

function renderBookings() {

    const filteredBookings =
        getFilteredBookings();


    bookingsTableBody.innerHTML = "";


    visibleBookingsCount.textContent =
        `${filteredBookings.length} жазылу`;


    if (filteredBookings.length === 0) {

        emptyBookings.classList.add("show");

        bookingsTableBody.style.display = "none";

        return;

    }


    emptyBookings.classList.remove("show");

    bookingsTableBody.style.display = "";


    filteredBookings
        .sort((firstBooking, secondBooking) => {

            return secondBooking.id - firstBooking.id;

        })
        .forEach((booking) => {

            const tableRow =
                document.createElement("tr");


            tableRow.innerHTML = `

                <td>

                    <div class="client-cell">

                        <strong>
                            ${escapeHTML(booking.clientName)}
                        </strong>

                        <a href="tel:${escapeHTML(booking.clientPhone)}">
                            ${escapeHTML(booking.clientPhone)}
                        </a>

                    </div>

                </td>


                <td>
                    ${escapeHTML(booking.service)}
                </td>


                <td>
                    ${escapeHTML(booking.master)}
                </td>


                <td>

                    <strong>
                        ${formatBookingDate(booking.date)}
                    </strong>

                    <br>

                    <span>
                        ${escapeHTML(booking.time)}
                    </span>

                </td>


                <td>

                    <span class="
                        status-badge
                        ${getStatusClass(booking.status)}
                    ">

                        ${getStatusText(booking.status)}

                    </span>

                </td>


                <td>

                    <button
                        type="button"
                        class="view-booking-button"
                        data-booking-id="${booking.id}"
                    >
                        Толық көру
                    </button>

                </td>

            `;


            bookingsTableBody.appendChild(tableRow);

        });

}
/* =========================================
   ЖАЗЫЛУ ТЕРЕЗЕСІН АШУ
========================================= */

function openBookingModal(bookingId) {

    const selectedBooking = bookings.find(
        (booking) => booking.id === bookingId
    );


    if (!selectedBooking) {
        return;
    }


    selectedBookingId = bookingId;


    modalClientName.textContent =
        selectedBooking.clientName || "Клиент";


    modalClientPhone.textContent =
        selectedBooking.clientPhone || "—";


    modalService.textContent =
        selectedBooking.service || "—";


    modalMaster.textContent =
        selectedBooking.master || "—";


    modalDate.textContent =
        formatBookingDate(selectedBooking.date);


    modalTime.textContent =
        selectedBooking.time || "—";


    modalComment.textContent =
        selectedBooking.comment ||
        "Пікір қалдырылмаған";


    modalStatusSelect.value =
        selectedBooking.status || "new";


    bookingModal.classList.add("show");

    document.body.classList.add("modal-open");

}


/* =========================================
   КЕСТЕДЕГІ БАТЫРМАНЫ БАСУ
========================================= */

bookingsTableBody.addEventListener(
    "click",
    (event) => {

        const viewButton =
            event.target.closest(
                ".view-booking-button"
            );


        if (!viewButton) {
            return;
        }


        const bookingId = Number(
            viewButton.dataset.bookingId
        );


        openBookingModal(bookingId);

    }
);


/* =========================================
   МОДАЛЬ ТЕРЕЗЕНІ ЖАБУ
========================================= */

function closeModal() {

    bookingModal.classList.remove("show");

    document.body.classList.remove("modal-open");

    selectedBookingId = null;

}


/* =========================================
   ЖАБУ БАТЫРМАСЫ
========================================= */

closeBookingModal.addEventListener(
    "click",
    closeModal
);


/* =========================================
   СЫРТҚЫ АЙМАҚТЫ БАСҚАНДА ЖАБУ
========================================= */

bookingModal.addEventListener(
    "click",
    (event) => {

        if (event.target === bookingModal) {
            closeModal();
        }

    }
);


/* =========================================
   ESC БАТЫРМАСЫМЕН ЖАБУ
========================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            bookingModal.classList.contains("show")
        ) {
            closeModal();
        }

    }
);
/* =========================================
   ЖАЗЫЛУ МӘРТЕБЕСІН САҚТАУ
========================================= */

saveBookingStatus.addEventListener(
    "click",
    () => {

        if (selectedBookingId === null) {
            return;
        }


        const bookingIndex = bookings.findIndex(
            (booking) => booking.id === selectedBookingId
        );


        if (bookingIndex === -1) {
            return;
        }


        bookings[bookingIndex].status =
            modalStatusSelect.value;


        localStorage.setItem(
            "salonBookings",
            JSON.stringify(bookings)
        );


        updateStatistics();

        renderBookings();

        closeModal();


        alert(
            "Жазылу мәртебесі сәтті өзгертілді."
        );

    }
);


/* =========================================
   ЖАЗЫЛУДЫ ӨШІРУ
========================================= */

deleteBooking.addEventListener(
    "click",
    () => {

        if (selectedBookingId === null) {
            return;
        }


        const deleteConfirmed = confirm(
            "Бұл жазылуды өшіргіңіз келе ме?"
        );


        if (!deleteConfirmed) {
            return;
        }


        bookings = bookings.filter(
            (booking) =>
                booking.id !== selectedBookingId
        );


        localStorage.setItem(
            "salonBookings",
            JSON.stringify(bookings)
        );


        updateStatistics();

        renderBookings();

        closeModal();

    }
);
/* =========================================
   АДМИН-ПАНЕЛЬДІ ЖАҢАРТУ
========================================= */

function refreshAdminPanel() {

    loadBookings();

    updateStatistics();

    renderBookings();

}


/* =========================================
   ІЗДЕУ
========================================= */

bookingSearch.addEventListener(
    "input",
    () => {

        renderBookings();

    }
);


/* =========================================
   МӘРТЕБЕ БОЙЫНША СҮЗУ
========================================= */

statusFilter.addEventListener(
    "change",
    () => {

        renderBookings();

    }
);


/* =========================================
   КҮН БОЙЫНША СҮЗУ
========================================= */

dateFilter.addEventListener(
    "change",
    () => {

        renderBookings();

    }
);


/* =========================================
   СҮЗГІЛЕРДІ ТАЗАЛАУ
========================================= */

clearFilters.addEventListener(
    "click",
    () => {

        bookingSearch.value = "";

        statusFilter.value = "all";

        dateFilter.value = "";

        renderBookings();

    }
);


/* =========================================
   ЖАЗЫЛУЛАРДЫ ҚАЙТА ЖАҢАРТУ
========================================= */

refreshBookings.addEventListener(
    "click",
    () => {

        refreshAdminPanel();

    }
);


/* =========================================
   БЕТ АШЫЛҒАНДА ІСКЕ ҚОСУ
========================================= */

/* =========================================
   ДЕМО ЖАЗЫЛУЛАРДЫ ҚОСУ
========================================= */

function createDemoBookings() {

    const savedBookings =
        JSON.parse(
            localStorage.getItem("salonBookings")
        ) || [];


    /* Жазылулар бар болса, қайта қоспайды */

    if (savedBookings.length > 0) {
        return;
    }


    const today = new Date();

    const tomorrow = new Date();

    tomorrow.setDate(
        tomorrow.getDate() + 1
    );


    const afterTomorrow = new Date();

    afterTomorrow.setDate(
        afterTomorrow.getDate() + 2
    );


    function formatDateForInput(date) {

        const year =
            date.getFullYear();

        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                date.getDate()
            ).padStart(2, "0");


        return `${year}-${month}-${day}`;

    }


    const demoBookings = [

        {
            id: Date.now() + 1,

            clientName: "Аружан",

            clientPhone: "+7 707 123 45 67",

            service: "Шаш бояу",

            master: "Шырай Тоқташ",

            date: formatDateForInput(tomorrow),

            time: "11:00",

            comment:
                "Шашымды ашық қоңыр түске бояғым келеді.",

            status: "new",

            createdAt:
                new Date().toLocaleString("kk-KZ")
        },


        {
            id: Date.now() + 2,

            clientName: "Мадина",

            clientPhone: "+7 747 555 22 11",

            service: "Кератин",

            master: "Айна",

            date: formatDateForInput(tomorrow),

            time: "15:00",

            comment:
                "Шашым ұзын, бағасын алдын ала білгім келеді.",

            status: "confirmed",

            createdAt:
                new Date().toLocaleString("kk-KZ")
        },


        {
            id: Date.now() + 3,

            clientName: "Әлия",

            clientPhone: "+7 775 888 44 33",

            service: "Шаш қию",

            master: "Дана",

            date: formatDateForInput(afterTomorrow),

            time: "17:00",

            comment: "",

            status: "new",

            createdAt:
                new Date().toLocaleString("kk-KZ")
        }

    ];


    localStorage.setItem(
        "salonBookings",
        JSON.stringify(demoBookings)
    );

}


/* =========================================
   АДМИН-ПАНЕЛЬДІ ІСКЕ ҚОСУ
========================================= */

createDemoBookings();

refreshAdminPanel();
/* =========================================
   ДЕМО ЖАЗЫЛУЛАРДЫ ҚАЙТА ҚАЛПЫНА КЕЛТІРУ
========================================= */

const resetDemoBookings =
    document.getElementById("resetDemoBookings");


if (resetDemoBookings) {

    resetDemoBookings.addEventListener("click", () => {

        const resetConfirmed = confirm(
            "Қазіргі жазылулар өшіріліп, демо жазылулар қайта қосылады. Жалғастырасыз ба?"
        );


        if (!resetConfirmed) {
            return;
        }


        localStorage.removeItem("salonBookings");


        createDemoBookings();


        bookingSearch.value = "";

        statusFilter.value = "all";

        dateFilter.value = "";


        refreshAdminPanel();


        alert(
            "Демо жазылулар қайта қалпына келтірілді."
        );

    });

}