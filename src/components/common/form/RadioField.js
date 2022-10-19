import React from 'react';
import { useSelector } from "react-redux";
import Radio from '@material-ui/core/Radio';
import RadioGroup from '@material-ui/core/RadioGroup';
import FormControlLabel from '@material-ui/core/FormControlLabel';
import FormControl from '@material-ui/core/FormControl';
import FormLabel from '@material-ui/core/FormLabel';
import { FormHelperText } from "@material-ui/core";

export default function RadioField(props) {
    const isRequired = props.required === undefined ? true : props.required;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <FormControl error={props.error} className={'w-100 mt-2'} >
            <FormLabel component="legend" required={isRequired} className={"text-" + selectedLangWriteFrom}>
                {props.label}
            </FormLabel>
            <RadioGroup className={flexRowClassName} name={props.name} value={''+props.value} onChange={props.onChange ? props.onChange : () => {}}>
                {props.options.map(option =>
                    <FormControlLabel key={'radio_option_' + option.value}
                                      control={<Radio color={"primary"} />}
                                      classes={{ root: 'mb-0' }}
                                      {...option}
                />)}
            </RadioGroup>
            <FormHelperText component="span" className={'float-' + selectedLangWriteFrom}>{props.helperText}</FormHelperText>
        </FormControl>
    );
};
