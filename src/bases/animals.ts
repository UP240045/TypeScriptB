interface Animal{
    name: string;
    type: string;
    age: number;
    ownerName: string;
    sound: () => void;
}
const A1: Animal = {
    name: "Perro",
    type: "canino",
    age : 8,
    ownerName: "Rodrigo",
    sound: ()=> {
        console.log("guau")
    }
};
const A2: Animal = {
    name: "gato",
    type: "felino",
    age: 20,
    ownerName: "Valentina",
    sound: () =>{
        console.log("miau")
    }
};
console.log(A1);
console.log(A2);