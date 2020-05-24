import React from 'react';
import { connect } from  'react-redux'
import { Typography } from '@material-ui/core';

import { APPBAR_LOGIN_BUTTON_BG_COLOR, APPBAR_LOGIN_BUTTON_COLOR, FORM_FIELD_TYPE_PHONE, FORM_FIELD_TYPE_PASSWORD, FORM_FIELD_TYPE_SUBMIT } from '../../constants';
import Form from '../../components/common/form/Form';
import { translate } from '../../i18n';

class Login extends React.Component {
    translate = (translationKey) => {
        return translate(translationKey, this.props.selectedLang);
    }

    formFieldDescriptions = () => {
        const translateMethod = this.translate;
        return [
            {
                name: 'phone',
                type: FORM_FIELD_TYPE_PHONE,
                label: translateMethod('form:phone:label'),
            },
            {
                name: 'password',
                type: FORM_FIELD_TYPE_PASSWORD,
                label: translateMethod('form:password:label'),
            },
            {
                type: FORM_FIELD_TYPE_SUBMIT,
                label: translateMethod('common:login'),
                width: 'fill',
                color: APPBAR_LOGIN_BUTTON_COLOR,
                backgroundColor: APPBAR_LOGIN_BUTTON_BG_COLOR,
            },
        ];
    }

    renderContent() {
        return <div>
            <Form
                fieldDescriptions={this.formFieldDescriptions()}
                onSubmit={(args) => {console.log('form submit ', args)}}
            />

            <div className="pt-2 pb-0">
                <Typography color="textSecondary" variant="body2" component="span">
                    {this.translate('common:forgot-password?')}
                </Typography>
            </div>
        </div>;
    }

    render() {
        return (
            <div className={'bg-white text-center my-5 p-5 mx-auto w-md-50 w-sm-100'}>
                {this.renderContent()}
            </div>
        );
    }
}

const mapStateToProps = state => {
    return {
        selectedLang: state.I18nReducer.selectedLang,
        selectedLangWriteFrom: state.I18nReducer.selectedLangWriteFrom,
    };
};


export default connect(mapStateToProps)(Login);
