import { Shape } from "./shapeModule.js";
export class Circle extends Shape {

    #radius;
    #x;
    #y;
    constructor(color, radius, x, y) {
        super();
        this.Color = color;
        this.Radius = radius;
        this.#x = x;
        this.#y = y;
    }
    set Radius(radius) {
        if (typeof radius === "number" && radius > 0) {
            this.#radius = radius;
        } else {
            console.log("Invalid radius");
        }
    }
    get Radius() {
        return this.#radius;
    }

    getArea() {
        super.DrawShape();
        return Math.PI * this.Radius * this.Radius;
    }
}