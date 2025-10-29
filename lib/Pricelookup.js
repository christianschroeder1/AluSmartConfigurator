let prices = [
    
    {name:"80cm-100cm-31cm-Mit-Klappenfach", price: 230.25 },
    {name:"100cm-100cm-31cm-Mit-Klappenfach", price: 247.06 },
    {name:"125cm-100cm-31cm-Mit-Klappenfach", price: 280.67 },
    {name:"150cm-100cm-31cm-Mit-Klappenfach", price: 305.88 },

    {name:"80cm-125cm-31cm-Mit-Klappenfach", price: 255.46 },
    {name:"100cm-125cm-31cm-Mit-Klappenfach", price: 280.67 },
    {name:"125cm-125cm-31cm-Mit-Klappenfach", price: 314.29 },
    {name:"150cm-125cm-31cm-Mit-Klappenfach", price: 339.50 },

    {name:"80cm-150cm-31cm-Mit-Klappenfach", price: 297.48 },
    {name:"100cm-150cm-31cm-Mit-Klappenfach", price: 322.96 },
    {name:"125cm-150cm-31cm-Mit-Klappenfach", price: 347.90 },
    {name:"150cm-150cm-31cm-Mit-Klappenfach", price: 373.11 },


    {name:"80cm-100cm-41cm-Mit-Klappenfach", price: 322.69 },
    {name:"100cm-100cm-41cm-Mit-Klappenfach", price: 322.69 },
    {name:"125cm-100cm-41cm-Mit-Klappenfach", price: 364.71 },
    {name:"150cm-100cm-41cm-Mit-Klappenfach", price: 381.51 },

    {name:"80cm-125cm-41cm-Mit-Klappenfach", price: 347.90 },
    {name:"100cm-125cm-41cm-Mit-Klappenfach", price: 364.71 },
    {name:"125cm-125cm-41cm-Mit-Klappenfach", price: 398.32 },
    {name:"150cm-125cm-41cm-Mit-Klappenfach", price: 423.35 },

    {name:"80cm-150cm-41cm-Mit-Klappenfach", price:305.88 },
    {name:"100cm-150cm-41cm-Mit-Klappenfach", price: 406.72 },
    {name:"125cm-150cm-41cm-Mit-Klappenfach", price: 431.93 },
    {name:"150cm-150cm-41cm-Mit-Klappenfach", price: 457.14 },


    {name:"80cm-100cm-31cm-Ohne-Klappenfach", price: 167.23 },
    {name:"100cm-100cm-31cm-Ohne-Klappenfach", price: 175.63 },
    {name:"125cm-100cm-31cm-Ohne-Klappenfach", price: 200.84 },
    {name:"150cm-100cm-31cm-Ohne-Klappenfach", price: 217.65 },

    {name:"80cm-125cm-31cm-Ohne-Klappenfach", price: 192.44 },
    {name:"100cm-125cm-31cm-Ohne-Klappenfach", price: 209.24 },
    {name:"125cm-125cm-31cm-Ohne-Klappenfach", price: 234.45 },
    {name:"150cm-125cm-31cm-Ohne-Klappenfach", price: 251.26 },

    {name:"80cm-150cm-31cm-Ohne-Klappenfach", price: 234.45 },
    {name:"100cm-150cm-31cm-Ohne-Klappenfach", price: 251.26 },
    {name:"125cm-150cm-31cm-Ohne-Klappenfach", price: 268.07 },
    {name:"150cm-150cm-31cm-Ohne-Klappenfach", price: 284.87 },


    {name:"80cm-100cm-41cm-Ohne-Klappenfach", price: 242.86 },
    {name:"100cm-100cm-41cm-Ohne-Klappenfach", price: 251.26 },
    {name:"125cm-100cm-41cm-Ohne-Klappenfach", price: 248.87 },
    {name:"150cm-100cm-41cm-Ohne-Klappenfach", price: 293.28 },

    {name:"80cm-125cm-41cm-Ohne-Klappenfach", price: 284.87 },
    {name:"100cm-125cm-41cm-Ohne-Klappenfach", price: 293.28 },
    {name:"125cm-125cm-41cm-Ohne-Klappenfach", price: 318.49 },
    {name:"150cm-125cm-41cm-Ohne-Klappenfach", price: 335.29 },

    {name:"80cm-150cm-41cm-Ohne-Klappenfach", price: 242.86 },
    {name:"100cm-150cm-41cm-Ohne-Klappenfach", price: 335.29 },
    {name:"125cm-150cm-41cm-Ohne-Klappenfach", price: 352.10 },
    {name:"150cm-150cm-41cm-Ohne-Klappenfach", price: 368.91 },
]



export function Lookup(setname){

    let setprice = 0;

    prices.forEach(price => { 
        if (price.name == setname)
            setprice = price.price;
    });


    return setprice;




}