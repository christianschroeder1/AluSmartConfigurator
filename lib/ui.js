import { Lookup } from "./Pricelookup.js";


export function modulepanels(shelf){

    

    const container = document.getElementById('panelcontainer');
    const template = document.getElementById('modulepaneltemp');
    
    //cleanup
    container.innerHTML = ''; 

    

    for (let index = 0; index < shelf.modules.length; index++) {

        const clone = template.content.cloneNode(true);
        clone.querySelector('h2').textContent = "Modul "+(index+1);

        // Optional: Text dynamisch ändern
        // clone.querySelector('h2').textContent = "Neuer Titel";
        // clone.querySelector('p').textContent = "Neuer Inhalt";
        //Removebutton

        const panelDiv = clone.querySelector('.modulepanel');

        //removebutton
        if(shelf.modules.length > 1){
            const button = document.createElement('a')
            button.id = "remove"+index;
            button.textContent = "X";
            button.onclick = () => Removemodule(index);
            button.className = "removebutton"           
            panelDiv.appendChild(button);


        }
        
        //selections
        

        const options = [{value:"80" , text:"80"},{value:"100" , text:"100"},{value:"125" , text:"125"},{value:"150" , text:"150"}]
        const defaultoption = {value:shelf.modules[index].width, text:shelf.modules[index].width};
        Createselect("Breite","width",options,panelDiv,index,defaultoption);

        const options2 = [{value:"100" , text:"100"},{value:"125" , text:"125"},{value:"150" , text:"150"}]
        const defaultoption2 = {value:shelf.modules[index].height, text:shelf.modules[index].height};
        Createselect("Höhe","height",options2,panelDiv,index,defaultoption2);
        
        const options3 = [{value:"31" , text:"31"},{value:"41" , text:"41"}]
        const defaultoption3 = {value:shelf.modules[index].depth, text:shelf.modules[index].depth};
        Createselect("Tiefe","depth",options3,panelDiv,index,defaultoption3);
        
        const options4 = [{value:"Mit-Klappenfach" , text:"Mit Klappenfach"},{value:"Ohne-Klappenfach" , text:"Ohne Klappenfach"}]
        const defaultoption4 = {value:shelf.modules[index].gate, text:shelf.modules[index].gate};
        Createselect("Klappenfach","gate",options4,panelDiv,index,defaultoption4);        
        // In den Container einfügen
        
        container.appendChild(clone);
        
    }


    if(shelf.modules.length < 6){    
        const addmodulepanel = document.createElement('a');
        addmodulepanel.classList.add("modulepanel","bordered");
        addmodulepanel.style.alignContent="center"
        addmodulepanel.style.minWidth = "250px"
        
        
        addmodulepanel.style.maxWidth = "200px"; // unbedingt setzen

        const addmodulebutton = document.createElement('button');
        addmodulebutton.onclick = () => Addmodule();
        addmodulebutton.textContent = "Neues Modul";
        addmodulepanel.append(addmodulebutton);

        container.appendChild(addmodulepanel);
    }
    


    
    Billtext(shelf.modules);


}




function Createselect(name,id,options,parent,moduleindex,defaultoption){
    const selectdiv = document.createElement('div'); selectdiv.style.margin = "-15px";
    const selectlabel = document.createElement('p');selectlabel.style.display =("inline-block");selectlabel.textContent = name;


    const select = document.createElement('select');
    select.id = id;
    select.name = name; 
    select.onchange = () => Changeattribute(moduleindex+"#"+id+"#"+ select.value);

    const option1 = document.createElement('option');
    option1.value = defaultoption.value;
    option1.text = defaultoption.text;
    select.append(option1);

    for (let o = 0; o < options.length; o++) {
        const option = document.createElement('option');
        option.value = options[o].value;
        option.textContent = options[o].text;


        if (option.text != option1.text)
            select.appendChild(option);
        
    }

    selectdiv.appendChild(selectlabel);
    selectdiv.appendChild(select);
    parent.appendChild(selectdiv);

}


function Billtext(modules){

    console.log("off to the billtext!");
    let billstring = "";
    
    let totalprice = 0;

    
    for (let m = 0; m < modules.length; m++) {
        

        const modulestring = modules[m].width+"cm-"+modules[m].height+"cm-"+modules[m].depth+"cm-"+modules[m].gate
        const singleprice = Lookup(modulestring);
        billstring += padRight(modulestring, 40) + singleprice.toFixed(2) + "€\n";
        
        totalprice += singleprice;
        
    }
    
    billstring += padRight("", 48,"_") +"\n";
    billstring += padRight("\nGesamtpreis", 41) + totalprice.toFixed(2) + "€\n";

    document.getElementById("billtext").textContent = billstring;

    

}


function padRight(str, length,char = " ") {
    return str + char.repeat(Math.max(0, length - str.length));
}

window. modulepanels = modulepanels;