import React, { useState } from 'react';
import { useHistory } from "react-router";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@material-ui/core";
import Translate from "../common/Translate";
import { useSelector } from "react-redux";
import PhoneField from "../common/form/PhoneField";
import { translate } from "../../i18n";

export default function PhoneInputDialog(props) {
    const history = useHistory();
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = selectedLangWriteFrom === 'right' ? 'flex-row-reverse' : '';
    const textAlign = selectedLangWriteFrom === 'right' ? 'text-right' : '';
    const [phone, setPhone] = useState(false);
    const onConfirm = () => history.push('/password/' + phone);
    const onChange = (event) => setPhone(event.target.value);

    return (
        <Dialog
            open={props.isVisible}
            onClose={props.onCancel}
        >
            <DialogTitle className={textAlign}>
                {props.title}
            </DialogTitle>

            <DialogContent className={textAlign + ' word_break_break_word'}>
                <PhoneField value={phone} onChange={onChange} name="phone" label={translate('form:phone:label', selectedLang)} />
            </DialogContent>

            <DialogActions className={flexRowClassName}>
                <Button onClick={props.onCancel} color="primary">
                    <Translate value="common:cancel" />
                </Button>
                <Button className="color_white" variant="contained" onClick={onConfirm} color="primary">
                    <Translate value="common:confirm" />
                </Button>
            </DialogActions>
        </Dialog>
    );
};

