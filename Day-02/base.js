import { Circle } from "./CircleModule.js";
import { Rectangle, Square } from "./SquaresModule.js";


let circle = new Circle("Blue", 10, 20, 30);
console.log(circle.Color);
console.log(circle.getArea());

let rectangle = new Rectangle("Green", 5, 10);
console.log(rectangle.Color);
console.log(rectangle.getArea());

let square = new Square("Yellow", 7);
console.log(square.Color);
console.log(square.getArea());
