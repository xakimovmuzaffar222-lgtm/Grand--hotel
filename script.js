
function bookRoom(roomName) {
    document.getElementById("room").value = roomName;
    document.getElementById("booking").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("bookingForm")
.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const room = document.getElementById("room").value;
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;

    if (checkout <= checkin) {
        alert("Ketish sanasi kelish sanasidan keyin bo‘lishi kerak!");
        return;
    }

    const booking = {
        name,
        phone,
        room,
        checkin,
        checkout
    };

    let bookings = JSON.parse(
        localStorage.getItem("hotelBookings") || "[]"
    );

    bookings.push(booking);

    localStorage.setItem(
        "hotelBookings",
        JSON.stringify(bookings)
    );

    document.getElementById("result").innerHTML =
        "Hurmatli " + name +
        "! Bron so‘rovingiz qabul qilindi!";

    this.reset();
});

function showAdmin() {
    const password = prompt("Administrator parolini kiriting:");

    if (password !== "12345") {
        alert("Parol noto‘g‘ri!");
        return;
    }

    const bookings = JSON.parse(
        localStorage.getItem("hotelBookings") || "[]"
    );

    if (bookings.length === 0) {
        alert("Hozircha bronlar mavjud emas.");
        return;
    }

    let result = "BRONLAR RO‘YXATI:\n\n";

    bookings.forEach((b, i) => {
        result +=
            (i + 1) + ". " + b.name +
            "\nTelefon: " + b.phone +
            "\nXona: " + b.room +
            "\nKelish: " + b.checkin +
            "\nKetish: " + b.checkout +
            "\n\n";
    });

    alert(result);
}
