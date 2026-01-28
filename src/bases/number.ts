let productp1 : number = 100;
let productp2 : number = 100;
let productp3 : number = 100;

let total : number = (productp1+productp2+productp3);
let descuento : number = 0.05;
let totalcdesc : number = (total-(total*descuento))

console.log("Producto 1:","Cafe","precio $"+productp1)
console.log("Producto 2:","leche","precio $"+productp2)
console.log("Producto 3:","Pan","precio $"+productp3)
console.log("Total a pagar",total)
console.log("descuento: "+(descuento*total))
console.log("Total con decuento",totalcdesc)