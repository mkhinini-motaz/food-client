import React from 'react';
import { connect } from  'react-redux'
import { Button } from '@material-ui/core';
import { withRouter } from "react-router-dom";

import { attemptClientLogin } from '../../../store/actions'
import {
    APPBAR_LOGIN_BUTTON_BG_COLOR,
    APPBAR_LOGIN_BUTTON_COLOR,
    FORM_FIELD_TYPE_PHONE,
    FORM_FIELD_TYPE_PASSWORD,
    FORM_FIELD_TYPE_SUBMIT,
    BOX_SHADOW_CSS_RULE
} from '../../../constants';
import Form from '../../../components/common/form/Form';
import Translate from "../../../components/common/Translate";
import ForgetPassword from "../../../components/auth/ForgetPassword";

class Login extends React.Component {
    formFieldDescriptions() {
        const clientLoginIsLoading = this.props.clientLoginIsLoading;
        return [
            {
                name: 'phone',
                type: FORM_FIELD_TYPE_PHONE,
                label: <Translate value="form:phone:label" />,
                variant: 'outlined',
                shrink: false,
            },
            {
                name: 'password',
                type: FORM_FIELD_TYPE_PASSWORD,
                label: <Translate value="form:password:label" />,
                variant: 'outlined',
                shrink: false,
            },
            {
                type: FORM_FIELD_TYPE_SUBMIT,
                label: <Translate value="common:login" />,
                fullWidth: true,
                color: APPBAR_LOGIN_BUTTON_COLOR,
                backgroundColor: APPBAR_LOGIN_BUTTON_BG_COLOR,
                isLoading: clientLoginIsLoading,
            },
        ];
    }

    renderContent() {
        return <div>
            <Form
                fieldDescriptions={this.formFieldDescriptions()}
                onSubmit={(formData) => this.props.attemptClientLogin(formData)}
            />

            <div className={"my-2"}>
                <Button className={"w-50"} variant="outlined" color={"primary"} onClick={() => this.props.history.push('/register')} >
                    <Translate value={"common:register"} />
                </Button>
            </div>

            <div className="pt-2 pb-0">
                <ForgetPassword />
            </div>
        </div>;
    };

    render() {
        return (
            <div className="container-fluid">
                <div className={'bg-white text-center my-5 p-5 mx-auto w-md-50 w-sm-100 border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                    {this.renderContent()}
                </div>
            </div>
        );
    }
}

const mapStateToProps = state => {
    return {
        selectedLang: state.I18nReducer.selectedLang,
        selectedLangWriteFrom: state.I18nReducer.selectedLangWriteFrom,
        clientLoginIsLoading: state.AuthReducer.clientLoginIsLoading,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        attemptClientLogin: ({ phone, password }) => dispatch(attemptClientLogin({ phone, password }))
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(withRouter(Login));
