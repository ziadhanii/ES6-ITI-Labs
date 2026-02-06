// 3 - Create constant project anonymouse object after takeing properties names
// and values  from user(using object literals)
// Note: names are projectId, projectName, duration and printData which console.log all project data 

let numberOfProperties;

do {
    numberOfProperties = Number(prompt("Enter number of properties"));
} while (isNaN(numberOfProperties) || numberOfProperties <= 0);

const project = {};

for (let i = 0; i < numberOfProperties; i++) {

    let key;

    do {
        key = prompt(`Enter property name ${i + 1}`);
    } while (!key || key.trim() === "" || key in project);


    let value;
    const isNumberField =
        key.toLowerCase().includes("id")
        || key.toLowerCase().includes("price")
        || key.toLowerCase().includes("duration")
        || key.toLowerCase().includes("number");


    if (isNumberField) {
        do {
            value = Number(prompt(`Enter value for ${key}`));
        } while (isNaN(value));
    } else {
        do {
            value = prompt(`Enter value for ${key}`);
        } while (!value || value.trim() === "");
    }

    project[key] = value;
}


project.printData = function () {
    for (const key in project) {
        if (key !== "printData") {
            console.log(`${key}: ${project[key]}`);
        }
    }
};

project.printData();
