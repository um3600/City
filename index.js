
    var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
    var selectedCity = prompt("Enter the name of a city to check if it's in the list:");

    if (cities.includes(selectedCity)) {
        console.log(selectedCity + " is in the list of cities.");
    } else {
        console.log(selectedCity + " is not in the list of cities.");
    }
