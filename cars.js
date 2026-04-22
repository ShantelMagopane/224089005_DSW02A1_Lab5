// 224089005

document.addEventListener("DOMContentLoaded", function() {
const car_images = document.getElementById("car-img");
const make_list = document.getElementById("make-list");

let guess_btn = document.getElementById("guess-btn");
let correct = document.getElementById("correct")
let total = document.getElementById("total");
let correct_guess = 0;
let total_guesses = 0;

const vintage_cars = ["VW", "BMW", "Benz", "Audi", "Ford","Ferrari","Jeep"];
const car_pics = ["VW_carBrand.jpg", "BMW_carBrand.jpg", "Benz_CarBrand.jpg", "Audi_carBrand.jpg", "Ford_carBrand.jpg", "Ferrari_carBrand.jpg", "Jeep_carBrand.jpg"];

function showRandomCar() {
    let random_Index = Math.floor(Math.random() * vintage_cars.length);
    let random_carBrand = vintage_cars[random_Index];
    let random_Image = car_pics[random_Index];
    
    car_images.src = random_Image;
    car_images.alt = random_carBrand;
    car_images.classList.remove("hidden");
    
    car_images.dataset.correctBrand = random_carBrand;
}

for(let i = 0; i < vintage_cars.length; i++){
    let option = document.createElement("option");
    option.value = vintage_cars[i];
    option.innerHTML = vintage_cars[i];
    make_list.appendChild(option);
}

make_list.value = vintage_cars[0];

showRandomCar();

guess_btn.addEventListener("click", function(){

    guess_btn.disabled = true;
    let choose_brand = make_list.value;

    if(!choose_brand){
        alert("Please select a brand");
        guess_btn.disabled = false;
        return;
    }

    let correct_carbrand = car_images.dataset.correctBrand;
    
    total_guesses++;

    if (choose_brand === correct_carbrand){
        correct_guess++;
        alert("Correct Guess!");
    }
    else{
        alert(`Wrong Guess! The car brand is ${correct_carbrand}`);
    }

    correct.innerHTML = correct_guess;
    total.innerHTML = total_guesses;

    showRandomCar();
    
    make_list.value = vintage_cars[0];

    guess_btn.disabled = false;
})

});
