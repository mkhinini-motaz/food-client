import React from 'react';

export default function MenuLayout(props) {
    return (
        <div className={"position-relative"} style={{ height: '100vh', width: '100vw' }}>
            <div className={"position-absolute"}>
                <img src="/img/city.jpg" alt="menu_background" style={{ height: '100vh', width: '100vw', filter: 'brightness(0.7)' }}/>
                {/*
            <iframe
                style={{ height: '100vh', width: '100vw' }}
                src="https://www.youtube.com/embed/sgpmlthJQFE?autoplay=1"
                title="YouTube video player" frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen></iframe>
            */}
            </div>

            {props.children}
        </div>
    );
};

