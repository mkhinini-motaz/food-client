import React from 'react';
import FormField from './FormField';
import {availableLangs} from "../../../i18n";
import Translate from "../Translate";
import {
    BASE_CLIENT_API_URL,
    FORM_FIELD_TYPE_PASSWORD,
    FORM_FIELD_TYPE_PHONE,
    FORM_FIELD_TYPE_SUBMIT,
    PHONE_REGEX, SHOP_ID
} from "../../../constants";
import axios from "axios";

export default function Form(props) {
    const initialValue = props.initialValue || {};
    let [errors, setErrors] = React.useState({});
    let [helperTexts, setHelperTexts] = React.useState({});
    let [value, setValue] = React.useState(initialValue);
    let fieldComponents = [];
    for (let fieldDescription of props.fieldDescriptions) {
        fieldComponents.push(
            <FormField
                key={'form-field-' + fieldDescription.name + '-' + fieldDescription.type}
                {...fieldDescription}
                value={value[fieldDescription.name]}
                onChange={(event) => {
                    setValue({...value, [fieldDescription.name]: event.target.value});
                    if (typeof props.onChange === 'function') {
                        props.onChange({...value, [fieldDescription.name]: event.target.value});
                    }
                }}
                error={errors[fieldDescription.name]}
                helperText={helperTexts[fieldDescription.name]}
            />
        );
    }

    const formIsValid = async () => {
        const errors = {};
        const helperTexts = {};
        for (let fieldDescription of props.fieldDescriptions) {
            if (fieldDescription.type === FORM_FIELD_TYPE_SUBMIT) {
                continue;
            }

            if (fieldDescription.required !== false && !value[fieldDescription.name]) {
                errors[fieldDescription.name] = true;
                helperTexts[fieldDescription.name] = <Translate value="validation:required"/>;
            } else if (
                fieldDescription.type === FORM_FIELD_TYPE_PHONE &&
                fieldDescription.validate
            ) {
                if (! PHONE_REGEX.test(value[fieldDescription.name])) {
                    errors[fieldDescription.name] = true;
                    helperTexts[fieldDescription.name] = <Translate value="validation:phone:invalid"/>;
                } else {
                    const response = await axios.post(BASE_CLIENT_API_URL + '/shop/' + SHOP_ID + '/phone', { phone: value[fieldDescription.name] });
                    if (response.data.data) {
                        errors[fieldDescription.name] = true;
                        helperTexts[fieldDescription.name] = <Translate value="validation:phone:used"/>;
                    }
                }
            } else if (
                fieldDescription.type === FORM_FIELD_TYPE_PASSWORD &&
                fieldDescription.confirmed &&
                value['password'] !== value['password_confirmation']
            ) {
                errors[fieldDescription.name] = true;
                helperTexts[fieldDescription.name] = <Translate value="validation:password:confirmation"/>;
            }
        }
        setErrors(errors);
        setHelperTexts(helperTexts);

        return 0 === Object.keys(errors).length;
    };

    const onSubmit = async (event) => {
        event.preventDefault();
        const formDataIsValid = await formIsValid();
        if (typeof props.onSubmit === 'function' && formDataIsValid) {
            props.onSubmit(value);
        }
        return false;
    };

    return (
        <form
            className={'w-100 ' + props.className}
            key={'form-' + props.fieldDescriptions.length}
            onSubmit={onSubmit}
        >
            {fieldComponents}
        </form>
    );
}
