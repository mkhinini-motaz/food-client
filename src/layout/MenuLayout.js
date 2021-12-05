import React from 'react';
import { useSelector } from "react-redux";

export default function MenuLayout(props) {
    return (
        <div className={"position-relative menu_layout_container "} style={{ backgroundColor: '#555',height: '100vh', width: '100vw' }}>
            {props.children}
        </div>
    );
};

