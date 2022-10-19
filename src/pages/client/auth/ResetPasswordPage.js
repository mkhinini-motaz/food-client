import React from 'react';
import { useSelector } from 'react-redux'
import ResetPassword from "../../../components/auth/ResetPassword";

export default function ResetPasswordPage (props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <div className="container-fluid mt-2">
            <div className={'row p-2 justify-content-center ' + flexRowClassName}>
                <ResetPassword key={'reset-password-component'} phone={props.phone} />
            </div>
        </div>
    );
}
