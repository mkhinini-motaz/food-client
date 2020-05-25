import React from 'react';
import { FormControl, TextField } from '@material-ui/core';
import InputMask from 'react-input-mask'

import { LOCAL_PHONE_MASK } from '../../../constants';
import { shortPhone } from '../../../utils';

export default function PhoneField(props) {
    return (
        <FormControl error={true} className="w-100 pb-3">
            <InputMask
                mask={LOCAL_PHONE_MASK}
                maskChar=" "
                value={props.value}
                onChange={(event) => {
                    event.target.value = shortPhone(event.target.value);
                    props.onChange(event)
                }}
            >
                {() => <TextField
                    InputLabelProps={{ shrink: props.shrink === false ? undefined : true }}
                    variant={props.variant || 'standard'}
                    name={props.name}
                    label={props.label}
                    required={props.required || true}
                />}
            </InputMask>
        </FormControl>

    );
}
