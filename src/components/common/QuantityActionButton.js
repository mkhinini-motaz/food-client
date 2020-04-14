import React from 'react';
import { Button, IconButton, Icon } from '@material-ui/core';

export default function QuantityActionButton(props) {
    let icons = [];
    if (props.count > 0) {
        icons.push((
            <IconButton
                variant="contained"
                color="secondary"
                className="no_focus_frame"
                onClick={event => props.onClick(props.count - 1)}
            >
                <Icon className="m-0">remove_circle</Icon>
            </IconButton>
        ));
        icons.push((
            <span variant="outlined" disabled>
                {props.count}
            </span>
        ));
    }
    const textAlign = 'text-' + (props.textAlign || 'center');
    return (
        <div className={'w-100 ' + textAlign}>
            {icons}
            <IconButton
                variant="contained"
                color="primary"
                className="no_focus_frame"
                onClick={event => props.onClick(props.count + 1)}
            >
                <Icon className="m-0">add_circle</Icon>
            </IconButton>

        </div>
    );
}