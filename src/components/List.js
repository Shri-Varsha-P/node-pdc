"use client";
import { useState } from "react";

export default function ListComponent(){
    
    const [listItems, setListItems] = useState([ "Apple", "Orange", "Strawberry" ]);
    const [text, setText] = useState("new");

    function ontextchange(e){
        console.log(e);
        setText(e.target.value);
    }

    function addToList(){
        console.log("ADD", text);
        setListItems([...listItems , text]);
    }
    
    function deleteFromList(index){
        console.log("DELETE", index); 

    }

    return (
        <div>
            <h2> List Section </h2>
            <h4>Add item</h4>
            <input 
                value={text}
                onChange={ontextchange}
            />
            <button
                onClick={addToList}
            > Add Item </button>
            <br />

            Item to add: {text} 
            
            <ul>
                {
                    listItems.map(
                        function iterate(item, index) {
                            return(
                                
                                    <li key={index}> {item} 
                                    <button 
                                    onClick={
                                        function whattodoonclick() {
                                            deleteFromList(index)
                                        }
                                
                                }>Remove</button> </li>
        
                                
                            );
                        })
                }
            </ul>
        </div>
    );
}