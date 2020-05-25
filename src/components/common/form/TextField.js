import React from 'react';
import { FormControl, InputLabel, Input } from '@material-ui/core';

export default function TextField(props) {
    return (
        <FormControl className={'w-100 my-2'} >
            <InputLabel
                htmlFor={'form_input_' + props.name}
                shrink={props.shrink === false ? undefined : true}
                variant={props.variant || 'standard'}
            >
                {props.label}
            </InputLabel>
            <Input
                id={'form_input_' + props.name}
                name={props.name}
                value={props.value}
                onChange={props.onChange ? props.onChange : ()=>{}}
                type={props.isHidden ? 'password' : ''}
                required={props.required || true}
            />
        </FormControl>
    );
}
