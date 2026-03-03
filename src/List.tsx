import { useState } from "react";

interface Props {
items:string[],
heading:string,
selectedItem?:(item:string)=>void
}   

function List({items,heading,selectedItem}:Props) {

// listItems=[];
    const [selectedItemIndex, setSelectedItemIndex] = useState(-1);

    return (
        <>
            <h1>{heading}</h1>
<li> { items.length===0 && <p>No items found</p>} </li>
            <ul className="list-group">
                {
                    items.map((e:any,index:number) => (
                        <li key={e} className={
                            "list-group-item " + (index === selectedItemIndex ? "active" : "")  
                        }
                        onClick={()=>{
                            setSelectedItemIndex(index);
                            selectedItem && selectedItem(e);
                        }}
                        >{e}</li>

                    ))}

            </ul>


        </>
    )
}


export default List