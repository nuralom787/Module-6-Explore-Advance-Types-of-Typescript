// Mapped Types

type areaOfNum = {
    height: Number;
    width: Number;
};


// Mapped Type With Creating String.
type areaOfString = {
    [key in "height" | "width"]: string;
};


// Mapped Type With Creating Boolean.
type areaOfBoolean = {
    [key in "height" | "width"]: Boolean;
};


// Mapped Type With Creating Boolean.
type areaOfNumbers = {
    [key in "height" | "width"]: Number;
};


// Mapped Type With Creating Keyof.
type areaOfNums = {
    [key in keyof areaOfNum]: Number;
};


// Mapped Type With Creating Generic Types.
type Area<T> = {
    [key in keyof T]: T[key];
};


const area1: Area<{
    height: string, width: number
}> = {
    height: "50",
    width: 40
}
