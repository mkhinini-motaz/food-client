import React from 'react';
import { useSelector } from 'react-redux'
import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@material-ui/core';

import { translate } from '../../i18n';

export default function ConfirmDialog(props) {
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = selectedLangWriteFrom === 'right' ? 'flex-row-reverse' : '';
    const textAlign = selectedLangWriteFrom === 'right' ? 'text-right' : '';

    return (
        <Dialog
            open={props.isVisible}
            onClose={props.onCancel}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
        >
            <DialogTitle id="alert-dialog-title" className={textAlign}>
                {props.title}
            </DialogTitle>

            <DialogContent>
                <DialogContentText id="alert-dialog-description" className={textAlign}>
                    {props.content}
                </DialogContentText>
            </DialogContent>

            <DialogActions className={flexRowClassName}>
                <Button onClick={props.onCancel} color="primary">
                    {translate('common:cancel', selectedLang)}
                </Button>
                <Button variant="contained" onClick={props.onConfirm} color="primary">
                    {translate('common:confirm', selectedLang)}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
