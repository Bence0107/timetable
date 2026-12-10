export const url = "https://raw.githubusercontent.com/mkatay/json_bells/refs/heads/main/rules";
export let adatok = {};

export async function getData(url, callback) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        callback(data);
        adatok = data;
    } catch (error) {
        console.error("Hiba az adatok lekérésekor: ", error);
    }
}

export function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    return {hours, minutes};
}