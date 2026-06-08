if(localStorage.getItem("admin") !== "true"){

    window.location.href =
        "login.html";
}

async function loadVisitors(){

    const response =
        await fetch("http://localhost:8081/visitor");

    const data =
        await response.json();

    let rows="";

    let checkedIn=0;
    let checkedOut=0;

    data.forEach(v=>{

        if(v.status==="CHECKED_IN"){
            checkedIn++;
        }

        if(v.status==="CHECKED_OUT"){
            checkedOut++;
        }

        rows+=`

<tr>
<td>${v.id}</td>
<td>${v.visitorName}</td>
<td>${v.phone}</td>
<td>${v.email}</td>
<td>${v.status}</td>

<td>
    <button class="checkout-btn"
            onclick="checkOutVisitor(${v.id})">
        Checkout
    </button>

    <button class="delete-btn"
            onclick="deleteVisitor(${v.id})">
        Delete
    </button>
</td>

</tr>

`;
    });

    document.getElementById("visitorTable").innerHTML =
        rows;

    document.getElementById("totalVisitors").innerText =
        data.length;

    document.getElementById("checkedInCount").innerText =
        checkedIn;

    document.getElementById("checkedOutCount").innerText =
        checkedOut;
}

async function checkoutVisitor(id){

    await fetch(
        `http://localhost:8081/visitor/${id}/checkout`,
        {
            method:"PUT"
        });

    loadVisitors();
}

async function deleteVisitor(id){

    await fetch(
        `http://localhost:8081/visitor/${id}`,
        {
            method:"DELETE"
        });

    loadVisitors();
}

function searchVisitor(){

    let input =
        document.getElementById("searchBox")
            .value.toLowerCase();

    let rows =
        document.querySelectorAll("#visitorTable tr");

    rows.forEach(row=>{

        let name =
            row.cells[1].innerText.toLowerCase();

        row.style.display =
            name.includes(input)
                ? ""
                : "none";
    });
}

function logout(){

    localStorage.removeItem("admin");

    window.location.href =
        "login.html";
}

loadVisitors();