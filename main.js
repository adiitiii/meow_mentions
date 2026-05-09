"use strict";

const contentContainer = document.querySelector(".content-box");
const contentImg = document.querySelector(".content-img");
const btn = document.querySelector(".btn");
const extraAdds = document.querySelector(".extra");

const renderFact = function (response) {
	let speechContainer = document.querySelector(".speech-box-container");

	if (!speechContainer) {
		speechContainer = document.createElement("article");
		speechContainer.classList.add("speech-box-container");
		const speechText = document.createElement("p");
		speechText.classList.add("speech-box-text");
		speechContainer.appendChild(speechText);
		contentContainer.appendChild(speechContainer);
	}

	const speechText = speechContainer.querySelector(".speech-box-text");
	speechText.textContent = Object.values(response)[0];
	contentContainer.style.opacity = 1;
};

const fact = async function () {
	const data = await fetch("https://catfact.ninja/fact");
	const response = await data.json();
	renderFact(response);
};

const clickSound = new Audio("cat-sound.mp3");

contentImg.addEventListener("click", function () {
	fact();
	btn.style.display = "none";
	extraAdds.classList.remove("hide");
	clickSound.play();
});

extraAdds.addEventListener("click", function () {
	fact();
});

const subHeading = document.querySelector(".sub-heading");

const words = subHeading.textContent.split(" ");

subHeading.innerHTML = "";

words.forEach((word, index) => {
	const span = document.createElement("span");
	span.textContent = word;
	subHeading.appendChild(span);

	if (index < words.length - 1) {
		subHeading.appendChild(document.createTextNode(" "));
	}
});

const fruits = ["apple", "banana", "orange"];

const lists = fruits.map((fruit) => {
	return fruit.toUpperCase();
});

console.log(lists);
