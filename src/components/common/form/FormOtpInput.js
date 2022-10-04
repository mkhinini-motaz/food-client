import React from 'react';
import OtpInput from 'react-otp-input';
import Translate from "../Translate";
import { Typography } from "@material-ui/core";
import { useDispatch, useSelector } from "react-redux";
import { Button } from '@material-ui/core';
import { requestOtp } from "../../../store/actions";

export default function FormOtpInput(props) {
    const dispatch = useDispatch();
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = 'my-2 align-items-center d-flex flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');

    const dispatchRequestOtp = () => {
        dispatch(requestOtp(props.requesterPhone, selectedLang))
    };

    return (
        <div className={flexRowClassName}>
            {! props.label ? '' : <>
                <Typography variant="body2" component="h6" align={selectedLangWriteFrom}>
                    <Translate value={props.label} textOnly={true} />
                </Typography>
                <span className={"mx-2"} />
            </>}
            <OtpInput
                value={props.value}
                onChange={otp => props.onChange({ target: { value: otp } })}
                numInputs={6}
                separator={<span> - </span>}
                isInputNum
                shouldAutoFocus
            />
            {! props.requesterPhone ? '' : <>
                <span className={"mx-2"} />
                <Button className={"bg_gold color_white"} variant="contained" onClick={dispatchRequestOtp}>
                    <Translate value={"form:otp:request"} />
                </Button>
            </>}
        </div>
    );
}
