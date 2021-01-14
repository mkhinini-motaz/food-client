import React from 'react';
import { connect } from  'react-redux'
import { Typography } from '@material-ui/core';

import { updateClientProfile } from '../../../store/actions'
import { COLOR_MAIN, FORM_FIELD_TYPE_PHONE, FORM_FIELD_TYPE_PASSWORD, FORM_FIELD_TYPE_EMAIL, FORM_FIELD_GOOGLE_MAP, FORM_FIELD_TYPE_SUBMIT } from '../../../constants';
import Form from '../../../components/common/form/Form';
import { translate } from '../../../i18n';

class Profile extends React.Component {
    translate = (translationKey, withoutWrapperSpan = false) => {
        return translate(translationKey, this.props.selectedLang, withoutWrapperSpan);
    }

    formFieldDescriptions = () => {
        const translateMethod = this.translate;
        const clientProfileUpdateIsLoading = this.props.clientProfileUpdateIsLoading;
        return [
            {
                name: 'first_name',
                label: translateMethod('form:first_name:label'),
            },
            {
                name: 'last_name',
                label: translateMethod('form:last_name:label'),
            },
            {
                name: 'email',
                label: translateMethod('form:email:label'),
                type: FORM_FIELD_TYPE_EMAIL,
            },
            {
                name: 'phone',
                type: FORM_FIELD_TYPE_PHONE,
                label: translateMethod('form:phone:label'),
            },
            {
                name: 'address',
                type: FORM_FIELD_GOOGLE_MAP,
// TODO: type address
                label: translateMethod('form:address:label'),
            },
            {
                name: 'password',
                type: FORM_FIELD_TYPE_PASSWORD,
                label: translateMethod('form:password:label'),
                confirmed: true, // TODO: implement and make confirmation internal in password
            },
            {
                name: 'password_confirmation',
                type: FORM_FIELD_TYPE_PASSWORD,
                label: translateMethod('form:password_confirmation:label'),
            },
            {
                type: FORM_FIELD_TYPE_SUBMIT,
                label: translateMethod('common:save'),
                color: 'white',
                backgroundColor: COLOR_MAIN,
                isLoading: clientProfileUpdateIsLoading,
            },
        ];
    }

    renderContent = () => {
        return <div>
            <Typography variant="h2" component="h2" color="primary" align={this.props.selectedLangWriteFrom}>
                {this.translate('common:profile', true)}
            </Typography>
            <Form
                initialValue={this.props.authClient}
                fieldDescriptions={this.formFieldDescriptions()}
                onSubmit={(formData) => this.props.attempClientLogin(formData)}
            />
        </div>;
    }

    render() {
        return (
            <div className={'bg-white text-center px-5 pb-5 pt-3 my-4 mx-auto w-md-75 w-sm-100'}>
                {this.renderContent()}
            </div>
        );
    }
}

const mapStateToProps = state => {
    return {
        selectedLang: state.I18nReducer.selectedLang,
        selectedLangWriteFrom: state.I18nReducer.selectedLangWriteFrom,
        clientProfileUpdateIsLoading: state.AuthReducer.clientLoginIsLoading,
        authClient: state.AuthReducer.authClient,
    };
};

const mapDispatchToProps = dispatch => {
    return {
        updateClientProfile: (clientProfileData) => dispatch(updateClientProfile(clientProfileData))
    };
};

export default connect(mapStateToProps, mapDispatchToProps)(Profile);
