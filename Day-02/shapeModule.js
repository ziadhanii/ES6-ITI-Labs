
export class Shape {
    #color = "Unknown";
    constructor() {
        if (new.target === Shape) {
            throw new Error("U Cannot");
        }
        this.#color = "Black";
    }
    set Color(color) {
        if (typeof color === "string" && color.trim() !== "") {
            this.#color = color;
        } else {
            console.log("Invalid color");
        }
    }
    get Color() {
        return this.#color;
    }

    DrawShape() {
        console.log("Color: " + this.Color);
    }
}