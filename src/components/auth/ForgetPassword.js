import React, { useState } from 'react';
import { Typography } from "@material-ui/core";
import Translate from "../common/Translate";
import PhoneInputDialog from "./PhoneInputDialog";

export default function ForgetPassword(props) {
    const [dialogIsOpen, setDialogIsOpen] = useState(false);
    const onClick = () => setDialogIsOpen(true);
    const onCancel = () => setDialogIsOpen(false);

    return (
        <div onClick={onClick}>
            <Typography color="textSecondary" variant="body2" component="span">
                <Translate value="common:forgot-password?" />
            </Typography>

            <PhoneInputDialog isVisible={dialogIsOpen} onCancel={onCancel}/>
        </div>
    );
};

