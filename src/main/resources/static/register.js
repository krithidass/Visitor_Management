const form = document.getElementById("visitorForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const visitor = {

        visitorName:
        document.getElementById("visitorName").value,

        phone:
        document.getElementById("phone").value,

        email:
        document.getElementById("email").value,

        purpose:
        document.getElementById("purpose").value,

        personToMeet:
        document.getElementById("personToMeet").value,

        visitDate:
        document.getElementById("visitDate").value,

        checkInTime:
        document.getElementById("checkInTime").value,

        checkOutTime: "",

        status: "CHECKED_IN"
    };

    const response = await fetch(
        "http://localhost:8081/visitor",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(visitor)
        });

    if(response.ok){

        alert("Visitor Registered Successfully");

        form.reset();
    }
    else{

        alert("Registration Failed");
    }

});