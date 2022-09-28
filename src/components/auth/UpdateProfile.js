import React, { useEffect, useState } from 'react';
import {
    BOX_SHADOW_CSS_RULE, COLOR_PRIMARY, FORM_FIELD_TYPE_OTP,
    FORM_FIELD_TYPE_PASSWORD,
    FORM_FIELD_TYPE_PHONE,
    FORM_FIELD_TYPE_SUBMIT
} from "../../constants";
import { Typography } from "@material-ui/core";
import Translate from "../common/Translate";
import Form from "../common/form/Form";
import { updateClientProfile } from "../../store/actions";
import { useDispatch, useSelector } from "react-redux";

export default function UpdateProfile(props) {
    const dispatch = useDispatch();
    const authClient = useSelector(state => state.AuthReducer.authClient);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const clientProfileUpdateIsLoading = useSelector(state => state.AuthReducer.clientProfileUpdateIsLoading);
    const [formData, setFormData] = useState(authClient);

    const otpFieldDescription = {
        name: 'otp',
        type: FORM_FIELD_TYPE_OTP,
        label: <Translate value="form:otp:label" />,
        required: false,
        requesterPhone: formData.phone,
    };

    useEffect(() => { setFormData(authClient); }, [authClient.id]);
    useEffect(() => { otpFieldDescription.requesterPhone = formData.phone }, [formData.phone]);

    const formFieldDescriptions = [
        {
            name: 'first_name',
            label: <Translate value="form:first_name:label" />,
        },
        {
            name: 'last_name',
            label: <Translate value="form:last_name:label" />,
        },
        {
            name: 'phone',
            type: FORM_FIELD_TYPE_PHONE,
            label: <Translate value="form:phone:label" />,
        },
        {
            type: FORM_FIELD_TYPE_SUBMIT,
            label: <Translate value="common:save" />,
            color: 'white',
            backgroundColor: COLOR_PRIMARY,
            isLoading: clientProfileUpdateIsLoading,
        },
    ];

    if (authClient.phone !== formData.phone) {
        formFieldDescriptions.splice(-1, 0, otpFieldDescription);
    }

    return (
        <div className="col-12 col-sm-6 px-3 px-sm-2 py-3 py-sm-0 w-md-75 w-sm-100">
            <div className={'bg-white text-center p-4 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
                <Typography variant="h2" component="h2" color="primary" align={selectedLangWriteFrom}>
                    <Translate value="common:profile" textOnly={true} />
                </Typography>
                <Form
                    key={'client_profile_update_' + authClient.id}
                    initialValue={authClient}
                    fieldDescriptions={formFieldDescriptions}
                    onChange={setFormData}
                    onSubmit={formData => dispatch(updateClientProfile(formData))}
                />
            </div>
        </div>
    );
};

