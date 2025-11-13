//!! Utility Types.


type products = {
    id: number;
    name: string;
    price: string;
    stock: number;
    color?: string;
};

// type productsSummery = {
//     id: number;
//     name: string;
//     price: string;
// }


//! Pick Utility Types.

/* Pick means koto gulo value nia ekta diffrent types create kora.*/

type productsSummery = Pick<products, "id" | "name" | "price">


//! Omit Utility Types.

/* omit means jeta jeta lagbena saytasayta bad dia ekta types create kora */

type productsSummeryWithoutStock = Omit<products, "stock" | "color">


//! Required Utility Types.

/* Required Types Means sob gula value nia ekta types create kora. tate optional jodi thake tao asbe */

type productsWithColor = Required<products>


//! Partial Utility Types.

/* Partial Types Means sob gula type e optional Thakbe */

type productsOptionals = Partial<products>


//! Read Only Utility Types.

/* Read Only Types Means Sob gulo type e read only thakbe */

type productsReadOnly = Readonly<products>


//! Record Utility Types.

/* Record Types Means jokhon amader kono empty object thakbe tokhon amra chaile aiter maddome object er key and value er type bole dite pari */

const productsRecord: Record<string, unknown> = {};

