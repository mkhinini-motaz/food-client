import React, { useState } from 'react';
import GoogleMapReact from 'google-map-react';
import RoomIcon from '@material-ui/icons/Room';

import { GOOGLE_MAP_API_KEY } from "../../../constants";

const center = {
    lat: 35.729,
    lng: 10.579,
};
const zoom = 14;

function GoogleMapField(props) {
    const [selectedCenter, setSelectedCenter] = useState(center); // props.;

    return (
        // Important! Always set the container height explicitly
        <div style={{ height: '100vh', width: '100%' }}>
            <GoogleMapReact
                bootstrapURLKeys={{ key: GOOGLE_MAP_API_KEY }}
                defaultCenter={center} // props.
                defaultZoom={zoom} // props.
                onClick={({ x, y, lat, lng, event }) => {
                    console.log({ x, y, lat, lng, event })
                    setSelectedCenter({ lat: lat.toFixed(5), lng: lng.toFixed(5) });
                }}
            >
                <RoomIcon
                    color={'primary'}
                    lat={selectedCenter.lat}
                    lng={selectedCenter.lng}
                />
            </GoogleMapReact>
        </div>
    );
}

export default GoogleMapField;
