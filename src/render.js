import { adatok, updateClock } from "./util";

export function getRules(data) {
    let html = "";
    let index = 0;
    for (const key in data) {
        html += `
        <label>
            <input type="radio" name="rules" value="${key}" ${index === 0 ? "checked" : ""}>
            ${data[key].title}
        </label>
        `;
        index ++;
    }
    document.querySelector(".class").innerHTML = html;
    getInfo(data);
}

export function renderClock() {
    const obj = updateClock();
    document.querySelector(".clock").innerHTML = `<h1>${obj.hours}:${obj.minutes}</h1>`;
    getInfo(adatok);
}

export function getInfo(data) {
    let kivalasztottIdo = document.querySelector('input[name="rules"]:checked').value;
    const tomb = data[kivalasztottIdo].rules;
    const most = new Date();
    const aktualisIdo = most.getHours() * 60 + most.getMinutes();
    let info = "";
    for (let i = 0; i < tomb.length; i++) {
        let kezdes = tomb[i].from.split(":");
        let vege = tomb[i].to.split(":");
        let kezdesPerc = Number(kezdes[0]) * 60 + Number(kezdes[1]);
        let vegePerc = Number(vege[0]) * 60 + Number(vege[1]);
        if (aktualisIdo >= kezdesPerc && aktualisIdo < vegePerc) {
            info = `Jelenleg a ${tomb[i].id}. óra van. Vége: ${tomb[i].to}`;
            break;
        }
        if (i < tomb.length - 1) {
            let kovetkezoKezdes = tomb[i + 1].from.split(":");
            let kovetkezoPerc = Number(kovetkezoKezdes[0]) * 60 + Number(kovetkezoKezdes[1]);
            if (aktualisIdo >= vegePerc && aktualisIdo < kovetkezoPerc) {
                info = `Szünet van. A ${tomb[i + 1].id}. óra következik: ${tomb[i + 1].from}-tól.`;
                break;
            }
        }
    }
    if (info === "") {
        if (aktualisIdo < Number(tomb[0].from.split(":")[0]) * 60 + Number(tomb[0].from.split(":")[1])) {
            info = `A tanítás még nem kezdődött el. Az 1. óra ${tomb[0].from}-kor kezdődik.`;
        } else {
            info = "A tanításnak vége.";
        }
    }
    document.querySelector(".info").innerHTML = info;
}