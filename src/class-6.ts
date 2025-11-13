// Constraint : strict rule deya.

// যখন কোন কিছুর টাইপ দেয়ার সময় আমরা এমন বলে দিতে চাই যে ওই প্রপাটির যেকোন ভ্যলু থাকতেই হবে হবে অরর্থাথ  ওই 2 টি ভ্যালু শিউও থাকা চাই তাহলে  constraint ব্যাবহার করা হয়।

// with extends


const createArrayWithGeneric = <T extends { id: number, name: string }>(value: T) => {
    {
        return [value];
    }
};

const student1 = {
    id: 12,
    name: "nur",
    watch: true
}

createArrayWithGeneric(student1)