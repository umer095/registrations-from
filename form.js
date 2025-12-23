document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault(); 

    var formData = readFormData();
    insertNewRecord(formData);

    alert("Form successfully submitted!");
    this.reset(); 
});

function readFormData() {
    var data = {};

    data.name = document.getElementById("name").value;
    data.email = document.getElementById("email").value;

    var pass = document.querySelectorAll("#password");
    data.password = pass[0].value;
    data.confirm = pass[1].value;

    data.birthdate = document.getElementById("birthdate").value;
    data.address = document.getElementById("Address").value;
    data.number = document.getElementById("NUmber").value;
    data.text = document.getElementById('text').value;
    data.male = document.getElementById('male').value;
    data.female = document.getElementById('female')
    return data;
}

function insertNewRecord(data) {
    var table = document
        .getElementById("person")
        .getElementsByTagName("tbody")[0];

    var row = table.insertRow();

    row.insertCell(0).innerHTML = data.name;
    row.insertCell(1).innerHTML = data.email;
    row.insertCell(2).innerHTML = data.password;
    row.insertCell(3).innerHTML = data.confirm;
    row.insertCell(4).innerHTML = data.birthdate;
    row.insertCell(5).innerHTML = data.address;
    row.insertCell(6).innerHTML = data.number;
    row.insertCell(7).innerHTML = data.text;
    row.insertCell(8).innerHTML = data.male;
    row.insertCell(9).innerHTML = data.female;
}
