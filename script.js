function login(){
    let u = document.getElementById("user").value;
    let p = document.getElementById("pass").value;

    if(u === "admin" && p === "1234"){
        document.getElementById("loginPage").classList.add("hidden");
        document.getElementById("dashboard").classList.remove("hidden");

        loadCharts(); // load charts
    } else {
        document.getElementById("error").innerText = "❌ Invalid Login";
    }
}

function logout(){
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("dashboard").classList.add("hidden");
}

/* CHARTS */
function loadCharts(){

    // BAR CHART
    new Chart(document.getElementById("barChart"), {
        type: 'bar',
        data: {
            labels: ["Jeans", "Shirts", "Jackets", "T-Shirts"],
            datasets: [{
                label: "Units Produced",
                data: [5000, 3000, 2000, 4000]
            }]
        }
    });

    // PIE CHART
    new Chart(document.getElementById("pieChart"), {
        type: 'pie',
        data: {
            labels: ["Domestic", "Export"],
            datasets: [{
                data: [60, 40]
            }]
        }
    });
}