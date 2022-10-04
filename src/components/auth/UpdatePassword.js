import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import Translate from "../common/Translate";
import { BOX_SHADOW_CSS_RULE, COLOR_PRIMARY, FORM_FIELD_TYPE_PASSWORD, FORM_FIELD_TYPE_SUBMIT, } from "../../constants";
import { Typography } from "@material-ui/core";
import Form from "../common/form/Form";
import { updateClientPassword } from "../../store/actions";

export default function UpdatePassword(props) {
    const dispatch = useDispatch();
    const authClient = useSelector(state => state.AuthReducer.authClient);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const clientPasswordUpdateIsLoading = useSelector(state => state.AuthReducer.clientPasswordUpdateIsLoading);

    const formFieldDescriptions = [
        {
            name: 'current_password',
            type: FORM_FIELD_TYPE_PASSWORD,
            label: <Translate value="form:current_password:label" />,
            confirmed: false, // TODO: implement and make confirmation internal in password
            required: false,
        },
        {
            name: 'password',
            type: FORM_FIELD_TYPE_PASSWORD,
            label: <Translate value="form:password:label" />,
            confirmed: true, // TODO: implement and make confirmation internal in password
            required: false,
        },
        {
            name: 'password_confirmation',
            type: FORM_FIELD_TYPE_PASSWORD,
            label: <Translate value="form:password_confirmation:label" />,
            required: false,
        },
        {
            type: FORM_FIELD_TYPE_SUBMIT,
            label: <Translate value="common:save" />,
            color: 'white',
            backgroundColor: COLOR_PRIMARY,
            isLoading: clientPasswordUpdateIsLoading,
        },
    ];

    return (
        <div className="col-12 col-sm-6 px-3 px-sm-2 py-3 py-sm-0 w-md-75 w-sm-100">
            <div className={'bg-white text-center p-4 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                <Typography variant="h3" component="h3" color="primary" align={selectedLangWriteFrom}>
                    <Translate value="form:password:update:title" textOnly={true} />
                </Typography>
                <Form
                    initialValue={authClient}
                    fieldDescriptions={formFieldDescriptions}
                    onSubmit={formData => dispatch(updateClientPassword(formData))}
                />
            </div>
        </div>
    );
};

