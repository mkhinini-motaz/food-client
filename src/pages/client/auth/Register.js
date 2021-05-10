import React from 'react';
import {Collapse, makeStyles, Typography} from '@material-ui/core';
import {BOX_SHADOW_CSS_RULE, COMPONENT_SHOW_DELAY} from "../../../constants";
import { useDispatch, useSelector} from "react-redux";
import Translate from "../../../components/common/Translate";
import {
    COLOR_PRIMARY,
    FORM_FIELD_TYPE_EMAIL,
    FORM_FIELD_TYPE_PASSWORD,
    FORM_FIELD_TYPE_PHONE,
    FORM_FIELD_TYPE_SUBMIT
} from "../../../constants";
import Form from "../../../components/common/form/Form";
import {clientRegister} from "../../../store/actions";

export default function Register(props) {
    const dispatch = useDispatch();
    const [ isShown, setIsShown ] = React.useState(false);
    const clientRegisterIsLoading = useSelector(state => state.AuthReducer.clientRegisterIsLoading);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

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
            name: 'email',
            label: <Translate value="form:email:label" />,
            type: FORM_FIELD_TYPE_EMAIL,
            required: false,
        },
        {
            name: 'phone',
            type: FORM_FIELD_TYPE_PHONE,
            label: <Translate value="form:phone:label" />,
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
            isLoading: clientRegisterIsLoading,
        },
    ];

    setTimeout(() => { setIsShown((previousIsShown) => true); }, COMPONENT_SHOW_DELAY);

    return (
        <Collapse in={isShown}>
            <div className={'bg-white px-5 py-3 my-3 mx-auto w-md-75 w-sm-100 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <div className="mb-2">
                    <Typography variant="h2" component="h2" color="primary" align={selectedLangWriteFrom}>
                        <Translate value="common:register" textOnly={true} />
                    </Typography>
                    <Typography variant="body1" color="textPrimary" component="p" align={selectedLangWriteFrom}>
                        <Translate value="common:register:description" />
                    </Typography>
                </div>
                <Form
                    fieldDescriptions={formFieldsDescription}
                    onSubmit={formData => dispatch(clientRegister(formData))}
                />
            </div>
        </Collapse>

    );
}
