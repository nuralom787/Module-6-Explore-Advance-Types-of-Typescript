// Genetic with function.

// Generic function.
const createArrayWithGeneric = <T>(value: T) => {
    {
        return [value];
    }
};



const arrString = createArrayWithGeneric("apple");
const arrNumber = createArrayWithGeneric(12354);
const arrObj = createArrayWithGeneric({
    id: 123,
    name: "nur"
});


// generic with Using tuple.


const createGenericWithTuple = <x, y>(params1: x, params2: y) => [params1, params2];


const res1 = createGenericWithTuple("nur", 132);
const res2 = createGenericWithTuple(false, { name: "nur" });


