let numberOfProperties;

do {
    numberOfProperties = Number(prompt("Enter number of properties"));
} while (isNaN(numberOfProperties) || numberOfProperties <= 0);

const project = {};

for (let i = 0; i < numberOfProperties; i++) {

    let key;

    do {
        key = prompt(`Enter property name ${i + 1}`);
    } while (
        !key ||
        key.trim() === "" ||
        key in project ||
        !/^[a-zA-Z]*$/.test(key)
    );


    let type;
    do {
        type = prompt(`Enter type for ${key} (string / number / boolean)`).toLowerCase();
    } while (!["string", "number", "boolean"].includes(type));


    let value;

    if (type === "number") {
        do {
            value = Number(prompt(`Enter number value for ${key}`));
        } while (isNaN(value));

    } else if (type === "boolean") {
        do {
            value = prompt(`Enter true or false for ${key}`).toLowerCase();
        } while (!["true", "false"].includes(value));

        value = value === "true";

    } else {
        do {
            value = prompt(`Enter text value for ${key}`);
        } while (!value || value.trim() === "" || isNaN(value));
    }

    project[key] = value;
}

project.printData = function () {
    for (const key in project) {
        if (key !== "printData") {
            console.log(`${key}: ${project[key]} (${typeof project[key]})`);
        }
    }
};

project.printData();
