import React from 'react';

export default function MenuLayout(props) {
    return (
        <div className={"position-relative"} style={{ height: '100vh', width: '100vw' }}>
            <div className={"position-absolute"} style={{ backgroundColor: '#555', height: '100vh', width: '100vw', filter: 'brightness(0.7)' }}>
            </div>

            {props.children}
        </div>
    );
};

