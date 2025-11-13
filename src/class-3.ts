// Dynamically Generalize: generic

// const roll = [1, 2, 3, 5, 4];
// Amra chaile diffrent type ao ai array er type define korte pari.

// Normal way
const roll: number[] = [1, 2, 3, 5, 4];

// Another Way.
const roll2: Array<number> = [1, 2, 3, 5, 4];

// Amra chaile ai Array<> aita k generic way tao use korte pari.

type GenericArray<value> = Array<value>;

const friends: GenericArray<string> = ["Mr. x", "md. y"];

// Same way te number and boolean value beboher kore jai.