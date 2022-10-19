import React from 'react';
import 'date-fns';
import DateFnsUtils from '@date-io/date-fns';
import { KeyboardDatePicker, MuiPickersUtilsProvider } from "@material-ui/pickers";
import { FormControl, FormHelperText, InputLabel } from "@material-ui/core";
import FormLabel from "@material-ui/core/FormLabel";
import { useSelector } from "react-redux";

export default function DateField(props) {
    const isRequired = props.required === undefined ? true : props.required;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const value = typeof props.value !== 'string' ?
        props.value :
        new Date(props.value.split('-').reverse().join('-'));

    return (
        <FormControl error={props.error} className={'w-100 my-2'} >
            <MuiPickersUtilsProvider utils={DateFnsUtils}>
                <FormLabel component="legend" required={isRequired} className={"text-" + selectedLangWriteFrom} >
                    {props.label}
                </FormLabel>
                <KeyboardDatePicker
                    value={value}
                    format="dd/MM/yyyy"
                    disableFuture={props.disableFuture ? true : undefined}
                    onChange={(newValue) => {
                        if (! props.onChange) {
                            return;
                        }
                        return props.onChange({ target: { value: newValue } })
                    }}
                />
            </MuiPickersUtilsProvider>
            <FormHelperText component="span" className={'float-' + selectedLangWriteFrom}>{props.helperText}</FormHelperText>
        </FormControl>
    );
};

