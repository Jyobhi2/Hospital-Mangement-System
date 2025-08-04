async function addPatient() {
    const name = document.getElementById("patient-name").value;
    const age = document.getElementById("patient-age").value;
    const disease = document.getElementById("patient-disease").value;

    const response = await fetch("http://localhost:5000/add-patient", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age, disease }),
    });

    const data = await response.json();
    alert(data.message || data.error);
    fetchPatients();
}

async function fetchPatients() {
    const response = await fetch("http://localhost:5000/patients");
    const patients = await response.json();
    const list = document.getElementById("patients-list");
    list.innerHTML = "";

    patients.forEach(patient => {
        list.innerHTML += `<li>${patient.name} - ${patient.age} - ${patient.disease} 
            <button onclick="deletePatient(${patient.id})">Delete</button>
        </li>`;
    });
}

async function deletePatient(id) {
    await fetch(`http://localhost:5000/delete-patient/${id}`, { method: "DELETE" });
    fetchPatients();
}

window.onload = fetchPatients;
