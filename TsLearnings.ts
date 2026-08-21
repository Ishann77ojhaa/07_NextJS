// let paymentMethod : 'Esewa' | 'Khalti' | 'COD' = "Khalti";

enum options{
    Esewa = "Esewa",
    Khalti = 'Khalti',
    Visa = "Visa",
    Mastercard = "Mastercard",
    COD = "COD"
}

const paymentMethod: options = options.Esewa;

console.log(paymentMethod)


const numbers:number[] = [1,2,3,4]
console.log(numbers)


//interface

interface IDetails{
   name: string,
   age: number | string,
   faculty ?: string,
   address ?: string
   semester ?: string
}

const Details: IDetails = {
    name: "Ishan",
    age: "Twenty-One",
    faculty: "Bsc.CSIT",
    address: "Damak"
}

console.log(Details)

//Fetching from IDetails
interface IEmployee extends IDetails{
   role ?: string
}

const Employee: IEmployee ={
    name : "Ishan",
    age : 21,
    address : "damak",
    role : "Developer"
}

console.log(Employee)

