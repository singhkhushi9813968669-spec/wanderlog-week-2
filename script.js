// Load trips from localStorage
let trips = JSON.parse(localStorage.getItem("trips")) || [];

let editIndex = -1;

// HTML Elements
const form = document.getElementById("tripForm");
const title = document.getElementById("title");
const destination = document.getElementById("destination");
const date = document.getElementById("date");
const image = document.getElementById("image");
const notes = document.getElementById("notes");
const tripContainer = document.getElementById("tripContainer");
const emptyState = document.getElementById("emptyState");
const submitBtn = document.getElementById("submitBtn");

// Render all trips
function renderTrips() {

    tripContainer.innerHTML = "";

    if (trips.length === 0) {
        emptyState.style.display = "block";
        return;
    }

    emptyState.style.display = "none";

    trips.forEach((trip, index) => {

        const card = document.createElement("div");
        card.className = "trip-card";

        card.innerHTML = `
            <img src="${trip.image || "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"}">

            <div class="trip-content">

                <h3>${trip.title}</h3>

                <p><strong>Destination:</strong> ${trip.destination}</p>

                <p><strong>Date:</strong> ${trip.date}</p>

                <p>${trip.notes}</p>

                <div class="trip-actions">

                    <button class="edit-btn" onclick="editTrip(${index})">
                        Edit
                    </button>

                    <button class="delete-btn" onclick="deleteTrip(${index})">
                        Delete
                    </button>

                </div>

            </div>
        `;

        tripContainer.appendChild(card);

    });

    localStorage.setItem("trips", JSON.stringify(trips));
}

// Add / Update Trip
form.addEventListener("submit", function(e){

    e.preventDefault();

    const trip = {

        title: title.value,
        destination: destination.value,
        date: date.value,
        image: image.value,
        notes: notes.value

    };

    if(editIndex === -1){

        trips.push(trip);

    }else{

        trips[editIndex] = trip;

        editIndex = -1;

        submitBtn.textContent = "Save Trip";
    }

    form.reset();

    renderTrips();

});

// Edit
function editTrip(index){

    const trip = trips[index];

    title.value = trip.title;
    destination.value = trip.destination;
    date.value = trip.date;
    image.value = trip.image;
    notes.value = trip.notes;

    editIndex = index;

    submitBtn.textContent = "Update Trip";

}

// Delete
function deleteTrip(index){

    if(confirm("Are you sure you want to delete this trip?")){

        trips.splice(index,1);

        renderTrips();

    }

}

// Initial Load
renderTrips();