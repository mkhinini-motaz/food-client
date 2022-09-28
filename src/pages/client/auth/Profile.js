import React from 'react';
import { useSelector } from 'react-redux'
import UpdateProfile from "../../../components/auth/UpdateProfile";
import UpdatePassword from "../../../components/auth/UpdatePassword";

export default function Profile () {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    return (
        <div className="container-fluid mt-2">
            <div className={'row p-2 justify-content-center ' + flexRowClassName}>
                <UpdateProfile />
                <UpdatePassword />
            </div>
        </div>
    );
}
