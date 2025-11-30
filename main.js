let numbers = [6, 12, 21, 30, 45, 53];

let somma = numbers.reduce((acc, num) => acc + num);
console.log(somma);

let media = somma / numbers.length;
console.log(media);

let minorimedia = numbers.filter(num => num < media);
console.log(minorimedia);

let maggiorimedia = numbers.filter(num => num > media);
console.log(maggiorimedia);