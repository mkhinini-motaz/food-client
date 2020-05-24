import React from 'react';
import { FormControl, TextField as MuiTextField } from '@material-ui/core';

export default function TextField(props) {
    return (
        <FormControl error={true} className="w-100 pb-3">
            <MuiTextField
                variant="outlined"
                name={props.name}
                label={props.label}
                value={props.value}
                onChange={props.onChange ? props.onChange : ()=>{}}
                type={props.isHidden ? 'password' : ''}
                required={props.required || true}
            />
        </FormControl>
    );
}
