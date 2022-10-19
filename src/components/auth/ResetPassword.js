import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import Translate from "../common/Translate";
import {
    BOX_SHADOW_CSS_RULE,
    COLOR_PRIMARY,
    FORM_FIELD_TYPE_OTP,
    FORM_FIELD_TYPE_PASSWORD,
    FORM_FIELD_TYPE_SUBMIT,
} from "../../constants";
import { Typography } from "@material-ui/core";
import Form from "../common/form/Form";
import { requestOtp, resetClientPassword, updateClientPassword } from "../../store/actions";

export default function ResetPassword(props) {
    const dispatch = useDispatch();
    const authClient = useSelector(state => state.AuthReducer.authClient);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const clientPasswordResetIsLoading = useSelector(state => state.AuthReducer.clientPasswordResetIsLoading);

    const formFieldDescriptions = [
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
            name: 'otp',
            type: FORM_FIELD_TYPE_OTP,
            label: <Translate value="form:otp:label" />,
            required: false,
            requesterPhone: props.phone,
        },
        {
            type: FORM_FIELD_TYPE_SUBMIT,
            label: <Translate value="common:save" />,
            color: 'white',
            backgroundColor: COLOR_PRIMARY,
            isLoading: clientPasswordResetIsLoading,
        },
    ];

    return (
        <div className="col-12 p-3 w-sm-75 ws-100">
            <div className={'bg-white text-center p-4 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                <Typography variant="h4" component="h1" color="primary" align={selectedLangWriteFrom}>
                    <Translate value="form:password:update:title" textOnly={true} />
                </Typography>
                <Form
                    initialValue={authClient}
                    fieldDescriptions={formFieldDescriptions}
                    onSubmit={formData => dispatch(resetClientPassword({ ...formData, phone: props.phone }))}
                />
            </div>
        </div>
    );
};

