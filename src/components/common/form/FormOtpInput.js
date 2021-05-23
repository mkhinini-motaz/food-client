import React from 'react';
import OtpInput from 'react-otp-input';

export default function FormOtpInput(props) {
    return (
        <div className="d-inline-block my-2">
            <OtpInput
                value={props.value}
                onChange={otp => props.onChange({ target: { value: otp } })}
                numInputs={6}
                separator={<span> - </span>}
                isInputNum
                shouldAutoFocus
            />
        </div>
    );
}
