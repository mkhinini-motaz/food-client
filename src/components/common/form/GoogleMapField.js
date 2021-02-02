import React, { useState } from 'react';
import GoogleMapReact, { GoogleMapMarkers } from 'google-map-react';
import Icon from '@material-ui/core/Icon';

import { GOOGLE_MAP_API_KEY } from "../../../constants";
import { FormControl, InputLabel } from "@material-ui/core";

const center = {
    lat: 35.729,
    lng: 10.579,
};
const zoom = 14;

// TODO: initial value
// TODO: fix error messages

export default function GoogleMapField(props) {
    console.log('GoogleMapField : props : ', props)
    const [selectedCenter, setSelectedCenter] = useState({ lat: null, lng: null });
    const isRequired    = props.required === undefined ? true : props.required;

    return (
        // Important! Always set the container height explicitly
        <FormControl error={props.error} className={'w-100 my-2 pt-2'}>
            <InputLabel
                htmlFor={'form_input_' + props.name}
                variant={props.variant || 'standard'}
                required={isRequired}
                shrink={true}
                style={{ fontSize: '1.25rem' }}
            >
                {props.label}
            </InputLabel>

            <div className={'MuiInput-formControl'} style={{ height: '50vh', width: '100%' }} >
                <GoogleMapReact
                    bootstrapURLKeys={{ key: GOOGLE_MAP_API_KEY }}
                    defaultCenter={center} // props.
                    defaultZoom={zoom} // props.
                    onClick={({ x, y, lat, lng, event }) => {
                        setSelectedCenter({ lat, lng });
                        event.target.value = { lat, lng };
                        props.onChange(event);
                    }}
                >
                    <Icon color={'primary'} lat={selectedCenter.lat} lng={selectedCenter.lng}>room</Icon>
                </GoogleMapReact>
            </div>

        </FormControl>
    );
}
