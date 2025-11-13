// type alice এর ক্ষেত্রে আমরা যেমন type লেখি তেমনি Interface ব্যাবহারের সময় ও আমাদের Interface লিকতে হবে।


// Type Alice beboharer niom.
type User = {
    name: string;
    age: number;
};

type role = {
    role: "admin" | "user";
}


// Type interface beboharer niom.
interface IUser {
    name: string;
    age: number
}

const user: User = {
    name: "Nur",
    age: 25
};

// Interface only work in: array, object, and Function.

/* interface and type beboharer somoy ek rokom dekhalao ader moddhe kisuta vinnota royse */

// Type k amra jevabe Intersection korte pare sevabe interface kaw amra chaile intersection korte pari.

// Interface k Intersection korte gele amader j way te jete hobe ta holo.

type userWithRole = User & role;

interface IUserWithRole extends IUser {
    role: "admin" | "user";
};


const user2: IUserWithRole = {
    name: "Alom",
    age: 24,
    role: "admin"
};

// So, amra jayta intersection er maddome korsi amra chaile same kaj ta interface er extends diao korte pari.

// When and What?

// Sohoj vasai bolte gele amader jokon kono kom property wala type thakbe tokon amra intersection beboher korte pari, and jokhon onek base base data thakbe like an object tokhon interface beboher korbo.


//  Function uses.

// With Type alice.
type add = (num1: number, num2: number) => number;

// With Interface.
interface IAdd {
    (num1: number, num2: number): number;
}

const add: add = (num1, num2) => num1 + num2;