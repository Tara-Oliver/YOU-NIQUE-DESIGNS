import { changes } from "./palette.js";

export const oopsBtn = document.createElement("button");
oopsBtn.innerText = "Oops!";
oopsBtn.setAttribute("id", "oopsBtn");
oopsBtn.setAttribute("class", "btn oopsbtn");

oopsBtn.addEventListener("click", () => {
	const change = changes.pop();
	if (change) {
		change.element.style.fill = change.previousColor;
	}
});

function displayImage(ev) {
	if (ev.currentTarget.id === "pumpBtn") {
		document.querySelector("#Layer_2").style.display = "none";
		document.querySelector("#Layer_3").style.display = "none";
		document.querySelector("#Layer_1").style.display = "inline-block";
	} else if (ev.currentTarget.id === "flatBtn") {
		document.querySelector("#Layer_2").style.display = "inline-block";
		document.querySelector("#Layer_1").style.display = "none";
		document.querySelector("#Layer_3").style.display = "none";
	} else {
		document.querySelector("#Layer_2").style.display = "none";
		document.querySelector("#Layer_1").style.display = "none";
		document.querySelector("#Layer_3").style.display = "inline-block";
	}
}

export function init(contentWrapper) {
	const designArea = document.createElement("div");
	designArea.setAttribute("class", "design box-borders");

	const designTitle = document.createElement("div");
	designTitle.innerText = "Design away";
	designTitle.setAttribute("id", "design_title");

	designTitle.appendChild(oopsBtn);
	designArea.appendChild(designTitle);
	contentWrapper.appendChild(designArea);

	const largePump = document.querySelector("#Layer_1");
	const largeFlat = document.querySelector("#Layer_2");
	const largeSnkr = document.querySelector("#Layer_3");
	designArea.append(largePump, largeSnkr, largeFlat);

	document.getElementById("pumpBtn").addEventListener("click", displayImage);
	document.getElementById("flatBtn").addEventListener("click", displayImage);
	document.getElementById("snkrBtn").addEventListener("click", displayImage);
}
