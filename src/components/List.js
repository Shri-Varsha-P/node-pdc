"use client";

import { useState } from "react";

export default function ListComponent() {

    const [listItems, setListItems] = useState([
        "Apple",
        "Orange",
        "Strawberry"
    ]);

    const [text, setText] = useState("");

    function ontextchange(e) {
        setText(e.target.value);
    }

    function addToList() {

        if (text.trim() === "") {
            return;
        }

        setListItems([...listItems, text]);

        setText("");
    }

    function deleteFromList(index) {

        const updatedList = listItems.filter(
            function (item, currentIndex) {
                return currentIndex !== index;
            }
        );

        setListItems(updatedList);
    }

    return (
        <div className="list-container">
            <h2>List Section</h2>

            <h4>Add Item</h4>

            <input
                value={text}
                onChange={ontextchange}
                placeholder="Enter item name"
            />

            <button onClick={addToList}>
                Add Item
            </button>

            <br />
            <br />

            Item to add: {text}

            <ul>
                {
                    listItems.map((item, index) => (
                        <li key={index}>
                            {item}

                            <button
                                onClick={() => deleteFromList(index)}
                            >
                                Remove
                            </button>
                        </li>
                    ))
                }
            </ul>
        </div>
    );
}