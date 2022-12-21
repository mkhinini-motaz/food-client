import React, { useState } from 'react';
import { GoogleMap, Marker, LoadScript, Polygon } from '@react-google-maps/api';

import { COLOR_PRIMARY, COLOR_SECONDARY, GOOGLE_MAP_API_KEY } from "../../../constants";
import LoadGoogleScript from "../LoadGoogleScript";

export default function GoogleMapField(props) {
    const containerStyle = {
        height: props.height || '300px',
        width: props.width || '100%'
    };

    const [positionClicked, setPositionClicked] = useState(false);
    const [center, setCenter] = useState({ lat: 35.729, lng: 10.579, });
    const [position, setPosition] = useState({ lat:0, lng: 0 });
    const [zoom, setZoom] = useState(props.zoom || 13);

    const onClick = event => {
        const location = { lat: event.latLng.lat(), lng: event.latLng.lng() };
        props.onChange(location);
        setPosition(location);
        if (! positionClicked) {
            setPositionClicked(true);
        }
    };

    navigator.geolocation.getCurrentPosition((position) => {
        if (positionClicked) {
            return;
        }
        const currentPosition = { lat: position.coords.latitude, lng: position.coords.longitude };
        props.onChange(currentPosition);
        setPosition(currentPosition);
        setTimeout(() => {
            setCenter(currentPosition);
            setZoom(15);
        }, 1500);

    });

    return (
        <LoadGoogleScript googleMapsApiKey={GOOGLE_MAP_API_KEY} >
            <GoogleMap
                mapContainerStyle={containerStyle}
                center={center}
                zoom={zoom}
                options={{
                    mapTypeControl: false,
                    streetViewControl: false,
                    fullscreenControl: false
                }}
                onClick={onClick}
            >
                <Marker position={position} />
                <Polygon onClick={onClick}
                         path={props.polygon}
                         options={{ strokeColor: COLOR_SECONDARY + '55', fillColor: COLOR_PRIMARY + '66' }}
                />
            </GoogleMap>
        </LoadGoogleScript>
    );
}
