//  Conditional Type : je type condition er oupor nirvorshil takay conditional type bol.





type a = null
type b = undefined

// type c = a extends null ? true : false;
type c = a extends null ? true : b extends undefined ? true : false;



