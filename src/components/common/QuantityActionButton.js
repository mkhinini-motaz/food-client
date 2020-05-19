import React from 'react';
import { IconButton, Icon } from '@material-ui/core';

export default function QuantityActionButton(props) {
    let icons = [];
    if (props.count > 0) {
        icons.push((
            <IconButton
                key="quantity-action-button-minus"
                variant="contained"
                color="secondary"
                className={'no_focus_frame' + (!props.hideCount ? '' : ' p-1' )}
                onClick={event => props.onClick(props.count - 1)}
            >
                <Icon className="m-0">remove_circle</Icon>
            </IconButton>
        ));

        if (! props.hideCount) {
            icons.push((
                <span key="quantity-action-button-count" variant="outlined" disabled>
                    {props.count}
                </span>
            ));
        }
    }

    const textAlign = 'text-' + (props.textAlign || 'center');
    return (
        <div className={'w-100 ' + textAlign}>
            {icons}
            <IconButton
                key="quantity-action-button-plus"
                variant="contained"
                color="primary"
                className={'no_focus_frame' + (!props.hideCount ? '' : ' p-1' )}
                onClick={event => props.onClick(props.count + 1)}
            >
                <Icon className="m-0">add_circle</Icon>
            </IconButton>

        </div>
    );
}