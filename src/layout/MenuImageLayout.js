import React from 'react';

export default function MenuImageLayout(props) {
    return (
        <div className={"position-relative menu_layout_container"} style={{ height: '100vh', width: '100vw' }}>
            <div className={"position-absolute"}>
                <img src="/img/city.jpg" alt="menu_background" style={{ height: '100vh', width: '100vw', filter: 'brightness(0.7)' }}/>
            </div>

            {props.children}
        </div>
    );
};

