import React from 'react';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogContentText from '@material-ui/core/DialogContentText';
import DialogTitle from '@material-ui/core/DialogTitle';

export default function ConfirmDialog(props) {
    return (
        <Dialog
            open={props.isVisible}
            onClose={props.onCancel}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
        >
            <DialogTitle id="alert-dialog-title">
                {props.title}
            </DialogTitle>

            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    {props.content}
                </DialogContentText>
            </DialogContent>

            <DialogActions>
                <Button onClick={props.onCancel} color="primary">
                    {'Annuler' /** TODO: translate */}
                </Button>
                <Button variant="contained" onClick={props.onConfirm} color="primary">
                    {'Confirmer' /** TODO: translate */}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
