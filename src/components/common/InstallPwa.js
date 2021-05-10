import React, { useEffect, useState } from "react";
import Translate from "./Translate";
import { Button } from "@material-ui/core";

const InstallPwa = () => {
    const [supportsPWA, setSupportsPWA] = useState(false);
    const [promptInstall, setPromptInstall] = useState(null);

    useEffect(() => {
        const handler = e => {
            e.preventDefault();
            setSupportsPWA(true);
            setPromptInstall(e);
        };
        window.addEventListener("beforeinstallprompt", handler);

        return () => window.removeEventListener("transitionend", handler);
    }, []);

    const onClick = evt => {
        evt.preventDefault();
        if (!promptInstall) {
            return;
        }
        promptInstall.prompt();
    };
    if (!supportsPWA) {
        return null;
    }
    return (
        <Button onClick={onClick}
                variant="contained"
                color="primary"
                className="link-button"
                id="setup_button"
                aria-label="Install app"
                title="Install app"
        >
            <Translate value="common:install" />
        </Button>
    );
};

export default InstallPwa;