import { Shape } from "./shapeModule.js";

export class Rectangle extends Shape {
    #width;
    #height;

    constructor(color, width, height) {
        super();
        this.Width = width;
        this.Height = height;
    }
    set Width(width) {
        if (typeof width === "number" && width > 0) {
            this.#width = width;
        } else {
            console.log("Invalid width");
        }
    }

    set Height(height) {
        if (typeof height === "number" && height > 0) {
            this.#height = height;
        } else {
            console.log("Invalid height");
        }
    }
    get Width() {
        return this.#width;
    }
    get Height() {
        return this.#height;
    }

    getArea() {
        super.DrawShape();
        return this.Width * this.Height;
    }

}

export class Square extends Rectangle {
    constructor(color, side) {
        super(color, side, side);
    }
}