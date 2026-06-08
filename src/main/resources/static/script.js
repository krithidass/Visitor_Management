const form = document.getElementById("visitorForm");

// ==========================
// REGISTER VISITOR
// ==========================
if(localStorage.getItem("admin") !== "true"){

    window.location.href = "login.html";
}


function logout(){

    localStorage.removeItem("admin");

    window.location.href = "login.html";
}

if (form) {

    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        const visitor = {

            visitorName: document.getElementById("visitorName").value,
            phone: document.getElementById("phone").value,
            email: document.getElementById("email").value,
            purpose: document.getElementById("purpose").value,
            personToMeet: document.getElementById("personToMeet").value,
            visitDate: document.getElementById("visitDate").value,
            checkInTime: document.getElementById("checkInTime").value,
            checkOutTime: "",
            status: "CHECKED_IN"
        };

        const response = await fetch(
            "http://localhost:8081/visitor",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(visitor)
            }
        );

        if (response.ok) {

            alert("Visitor Registered Successfully");

            window.location.href = "dashboard.html";

        } else {

            alert("Failed To Register Visitor");
        }

    });

}

// ==========================
// LOAD VISITORS
// ==========================

async function loadVisitors() {

    const response =
        await fetch("http://localhost:8081/visitor");

    const data =
        await response.json();

    let rows = "";

    let checkedIn = 0;
    let checkedOut = 0;

    data.forEach(v => {

        if (v.status === "CHECKED_IN") {
            checkedIn++;
        }

        if (v.status === "CHECKED_OUT") {
            checkedOut++;
        }

        rows += `
        <tr>

            <td>${v.id}</td>
            <td>${v.visitorName}</td>
            <td>${v.phone}</td>
            <td>${v.email || ""}</td>
            <td>${v.purpose}</td>
            <td>${v.personToMeet}</td>
            <td>${v.visitDate}</td>
            <td>${v.status}</td>

            <td>

                <button class="checkout-btn"
        onclick="checkOutVisitor(${v.id})">
    Check Out
</button>

<button class="delete-btn"
        onclick="deleteVisitor(${v.id})">
    Delete
</button>

            </td>

        </tr>
        `;
    });



    const table =
        document.getElementById("visitorTable");

    if (table) {
        table.innerHTML = rows;
    }

    const total =
        document.getElementById("totalVisitors");

    if (total) {
        total.innerText = data.length;
    }

    const checkedInElement =
        document.getElementById("checkedInCount");

    if (checkedInElement) {
        checkedInElement.innerText = checkedIn;
    }

    const checkedOutElement =
        document.getElementById("checkedOutCount");

    if (checkedOutElement) {
        checkedOutElement.innerText = checkedOut;
    }
}

// ==========================
// CHECK OUT
// ==========================

async function checkOutVisitor(id) {

    const response =
        await fetch(
            `http://localhost:8081/visitor/${id}/checkout`,
            {
                method: "PUT"
            }
        );

    if (response.ok) {

        alert("Visitor Checked Out");

        loadVisitors();
    }
}

// ==========================
// DELETE
// ==========================

async function deleteVisitor(id) {

    if (!confirm("Delete Visitor?")) {
        return;
    }

    const response =
        await fetch(
            `http://localhost:8081/visitor/${id}`,
            {
                method: "DELETE"
            }
        );

    if (response.ok) {

        alert("Visitor Deleted");

        loadVisitors();
    }
}

// ==========================
// SEARCH
// ==========================

function searchVisitor() {

    const input =
        document.getElementById("searchBox")
            .value
            .toLowerCase();

    const rows =
        document.querySelectorAll("#visitorTable tr");

    rows.forEach(row => {

        const name =
            row.cells[1].innerText.toLowerCase();

        if (name.includes(input)) {

            row.style.display = "";

        } else {

            row.style.display = "none";
        }

    });
}

// ==========================
// INITIAL LOAD
// ==========================

if (document.getElementById("visitorTable")) {

    loadVisitors();
}