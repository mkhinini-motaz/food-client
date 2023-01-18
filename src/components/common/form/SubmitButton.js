import React from 'react';
import { Button } from '@material-ui/core';

import Loader from '../Loader';
import { useSelector } from "react-redux";

export default function SubmitButton(props) {
    let buttonStyle = {};
    if (props.color) {
        buttonStyle.color = props.color;
    }
    if (props.backgroundColor) {
        buttonStyle.backgroundColor = props.backgroundColor;
    }

    const className = (props.className ? props.className : '') + (props.fullWidth ? ' w-100' : '');

    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = 'w-100 my-2 d-flex justify-content-center flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <div key="form-submit-button" className={flexRowClassName}>
            {props.isLoading ?
                <Loader size={40} /> :
                <Button variant="contained" className={className} style={buttonStyle} type="submit" onClick={props.onClick}>
                    {props.label}
                </Button>
            }
        </div>
    );
}
