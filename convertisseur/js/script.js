const categorySelect = document.getElementById("category");
const inputValue = document.getElementById("inputValue");
const fromUnit = document.getElementById("fromUnit");
const toUnit = document.getElementById("toUnit");
const convertButton = document.getElementById("convertButton");
const swapButton = document.getElementById("swapButton");
const resultOutput = document.getElementById("result");
const errorMessage = document.getElementById("errorMessage");

const units = {
    length: {
        m: { label: "Mètre (m)", factor: 1 },
        km: { label: "Kilomètre (km)", factor: 1000 },
        cm: { label: "Centimètre (cm)", factor: 0.01 },
        mm: { label: "Millimètre (mm)", factor: 0.001 }
    },
    mass: {
        kg: { label: "Kilogramme (kg)", factor: 1 },
        g: { label: "Gramme (g)", factor: 0.001 },
        mg: { label: "Milligramme (mg)", factor: 0.000001 },
        t: { label: "Tonne (t)", factor: 1000 }
    },
    temperature: {
        c: { label: "Celsius (°C)" },
        f: { label: "Fahrenheit (°F)" },
        k: { label: "Kelvin (K)" }
    }
};

function populateUnits() {
    const selectedCategory = categorySelect.value;
    const categoryUnits = units[selectedCategory];

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    Object.entries(categoryUnits).forEach(([key, unit]) => {
        const fromOption = new Option(unit.label, key);
        const toOption = new Option(unit.label, key);

        fromUnit.add(fromOption);
        toUnit.add(toOption);
    });

    if (toUnit.options.length > 1) {
        toUnit.selectedIndex = 1;
    }

    resultOutput.textContent = "—";
    errorMessage.textContent = "";
}

function convertTemperature(value, from, to) {
    let celsius = value;

    if (from === "f") {
        celsius = (value - 32) * 5 / 9;
    } else if (from === "k") {
        celsius = value - 273.15;
    }

    if (to === "f") {
        return celsius * 9 / 5 + 32;
    }

    if (to === "k") {
        return celsius + 273.15;
    }

    return celsius;
}

function convert() {
    const value = Number(inputValue.value);
    const from = fromUnit.value;
    const to = toUnit.value;
    const category = categorySelect.value;

    errorMessage.textContent = "";

    if (inputValue.value.trim() === "" || !Number.isFinite(value)) {
        resultOutput.textContent = "—";
        errorMessage.textContent = "Veuillez saisir une valeur numérique valide.";
        return;
    }

    if (category === "temperature" && value < -273.15 && from === "c") {
        errorMessage.textContent = "Une température ne peut pas être inférieure au zéro absolu.";
        resultOutput.textContent = "—";
        return;
    }

    let result;

    if (category === "temperature") {
        result = convertTemperature(value, from, to);
    } else {
        const baseValue = value * units[category][from].factor;
        result = baseValue / units[category][to].factor;
    }

    resultOutput.textContent = `${Number(result.toFixed(6))} ${toUnit.options[toUnit.selectedIndex].text.match(/\((.*?)\)/)?.[1] || ""}`;
}

categorySelect.addEventListener("change", populateUnits);
convertButton.addEventListener("click", convert);

swapButton.addEventListener("click", () => {
    const previousFrom = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = previousFrom;

    if (inputValue.value.trim() !== "") {
        convert();
    }
});

inputValue.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        convert();
    }
});

populateUnits();
