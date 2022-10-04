import React, { useEffect } from 'react';
import { Collapse, Slide, Typography } from '@material-ui/core';
import {
    BOX_SHADOW_CSS_RULE, CLIENT,
    COMPONENT_SHOW_DELAY,
    FORM_FIELD_TYPE_DATE,
    FORM_FIELD_TYPE_OTP, FORM_FIELD_TYPE_RADIO
} from "../../../constants";
import { useDispatch, useSelector} from "react-redux";
import Translate from "../../../components/common/Translate";
import { COLOR_PRIMARY, FORM_FIELD_TYPE_PASSWORD, FORM_FIELD_TYPE_PHONE, FORM_FIELD_TYPE_SUBMIT } from "../../../constants";
import Form from "../../../components/common/form/Form";
import { clientRegister, requestOtp, showSnackbar } from "../../../store/actions";
import { formatDate, queryParams, subtractYears, useEffectSetTimeout } from "../../../utils";

export default function Register(props) {
    const dispatch = useDispatch();

    const phone       = queryParams().get('phone')?.replace(' ', '+');
    const invite_code = queryParams().get('inviteCode');
    const [ mainFormIsShown, setMainFormIsShown ] = React.useState(false);
    const [ phoneConfirmationIsShown, setPhoneConfirmationIsShown ] = React.useState(false);
    const [ registrationFormData, setRegistrationFormData] = React.useState({ phone, invite_code });

    const clientRegisterIsLoading = useSelector(state => state.AuthReducer.clientRegisterIsLoading);
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const textAlignClassName = selectedLangWriteFrom === 'right' ? 'text-right' : '';

    const onRegistrationSubmitForm = formData => {
        setMainFormIsShown(false);
        setTimeout(() => { setPhoneConfirmationIsShown(true); }, COMPONENT_SHOW_DELAY);

        setRegistrationFormData({ ...formData, birth_date: formatDate(formData.birth_date.getTime() / 1000, '-') });
        dispatch(requestOtp(formData.phone, selectedLang))
    };
    const onOtpSubmitForm = formData => {
        dispatch(clientRegister({ ...registrationFormData, otp: formData.otp, invite_code }))
    };

    const formFieldsDescription = [
        {
            name: 'first_name',
            label: <Translate value="form:first_name:label" />,
        },
        {
            name: 'last_name',
            label: <Translate value="form:last_name:label" />,
        },
        {
            name: 'gender',
            label: <Translate value="form:gender:label" />,
            type: FORM_FIELD_TYPE_RADIO,
            options: [
                { value: ''+CLIENT.GENDER_MALE, label: <Translate value={"common:male"}/> },
                { value: ''+CLIENT.GENDER_FEMALE, label: <Translate value={"common:female"}/> },
            ]
        },
        {
            name: 'birth_date',
            label: <Translate value="form:birth_date:label" />,
            type: FORM_FIELD_TYPE_DATE,
            disableFuture: true,
        },
        {
            name: 'phone',
            type: FORM_FIELD_TYPE_PHONE,
            label: <Translate value="form:phone:label" />,
            validate: true,
        },
        {
            name: 'password',
            type: FORM_FIELD_TYPE_PASSWORD,
            label: <Translate value="form:password:label" />,
            confirmed: true,
        },
        {
            name: 'password_confirmation',
            type: FORM_FIELD_TYPE_PASSWORD,
            label: <Translate value="form:password_confirmation:label" />,
        },
        {
            type: FORM_FIELD_TYPE_SUBMIT,
            label: <Translate value="common:save" />,
            color: 'white',
            backgroundColor: COLOR_PRIMARY,
            isLoading: clientRegisterIsLoading, // TODO: not working, should disable multiple clicks
        },
    ];
    const otpFormFieldsDescription = [
        { name: 'otp', type: FORM_FIELD_TYPE_OTP },
        {
            type: FORM_FIELD_TYPE_SUBMIT,
            label: <Translate value="otp:submit" />,
            color: 'white',
            backgroundColor: COLOR_PRIMARY,
            isLoading: clientRegisterIsLoading, // TODO: not working, should disable multiple clicks
        },
    ];

    useEffectSetTimeout(() => { setMainFormIsShown((previousIsShown) => true); }, COMPONENT_SHOW_DELAY);

    return (
        <div className="container-fluid mt-2">
            <Collapse in={mainFormIsShown}>
                <div className={'bg-white px-5 py-3 my-3 mx-auto w-md-75 w-sm-100 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                    <div className="mb-2">
                        <Typography variant="h2" component="h2" color="primary" align={"center"} >
                            <Translate value="common:register" textOnly={true} />
                        </Typography>
                        <Typography variant="body1" color="textPrimary" component="p" align={selectedLangWriteFrom}>
                            <Translate value="common:register:description" />
                        </Typography>
                    </div>
                    <Form initialValue={registrationFormData}
                          fieldDescriptions={formFieldsDescription}
                          onSubmit={onRegistrationSubmitForm}
                    />
                </div>
            </Collapse>
            <Slide direction="left" in={phoneConfirmationIsShown} mountOnEnter unmountOnExit>
                <div className={'bg-white px-5 py-3 my-3 mx-auto w-md-75 w-sm-100 border_radius_15'}
                     style={{ boxShadow: BOX_SHADOW_CSS_RULE }}
                >
                    <div>
                        <Typography variant="h3" component="h3" color="primary" align={selectedLangWriteFrom}>
                            <Translate value="otp:validation:title" textOnly={true} />
                        </Typography>
                        <Typography variant="body1" color="textPrimary" component="p" align={selectedLangWriteFrom}>
                            <Translate value="otp:validation:description" />
                        </Typography>
                    </div>

{/* TODO: didn't receive sms */}

                    <div className={textAlignClassName + ' mt-2 mx-auto wd-50 wd-sm-25'}>
                        <Form fieldDescriptions={otpFormFieldsDescription}
                              onSubmit={onOtpSubmitForm}
                        />
                    </div>
                </div>
            </Slide>
        </div>
    );
}
