import React from 'react';

export default function MenuLayout(props) {
    return (
        <div className={"position-relative"} style={{ backgroundColor: '#555',height: '100vh', width: '100vw' }}>
            {props.children}
        </div>
    );
};

