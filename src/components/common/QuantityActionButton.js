import React from 'react';
import { IconButton, Icon } from '@material-ui/core';
import { translate } from "../../i18n";

export default function QuantityActionButton(props) {
    const icons = [];
    const step = props.forWeight ? 200 : 1;
    const lang = props.lang;
    if (props.count > 0) {
        icons.push((
            <IconButton
                key="quantity-action-button-minus"
                variant="contained"
                color="secondary"
                className={'no_focus_frame' + (! props.hideCount ? '' : ' p-1' )}
                onClick={event => {props.onClick(props.count - step, -step)}}
            >
                <Icon className="m-0">remove_circle</Icon>
            </IconButton>
        ));

        if (! props.hideCount) {
            icons.push((
                <span key="quantity-action-button-count" variant="outlined" disabled className={"lang_aware"} style={{ paddingTop: '12px', paddingBottom: '12px' }}>
                    {props.count > 999 ?
                        [<span>{(props.count / 1000).toString().replace('.', ',')}</span>, <span>{(props.forWeight ? translate('common:kg', lang, true) : '')}</span>] :
                        [<span>{props.count}</span>, <span>{props.forWeight ? translate('common:g', lang, true) : ''}</span>]
                    }
                </span>
            ));
        }
    }

    let rootClasses = 'w-100 text-' + (props.textAlign || 'center') +
        ' ' + (props.classes && props.classes.root ? props.classes.root : '');

    return (
        <div className={rootClasses} style={props.style} >
            {icons}
            <IconButton
                key="quantity-action-button-plus"
                variant="contained"
                color="primary"
                className={'no_focus_frame' + (! props.hideCount ? '' : ' p-1' )}
                onClick={event => {props.onClick(props.count + step, step)}}
            >
                <Icon className="m-0">add_circle</Icon>
            </IconButton>

        </div>
    );
}
