import React from 'react';
import { useSelector } from "react-redux";
import { Typography } from '@material-ui/core';

import Translate from "../../components/common/Translate";
import { BOX_SHADOW_CSS_RULE } from "../../constants";

export default function About(props) {
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const paragraphClassName    = 'my-3 d-flex ' + flexRowClassName;
    const logoPosition = { bottom: 5, [selectedLangWriteFrom === 'right' ? 'left' : 'right']: 0 };

    return (
        <div className="container-fluid mt-4">
            <div className={'row p-3 mx-2 bg-white border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <div className='col-12 text-justify position-relative' >
                    <div className="mb-2 d-flex justify-content-center">
                        <img width="350px" height="100px" src="/img/ghost.svg" alt="logo"/>
                    </div>
                    <Typography component="p" variant="body1" color="textPrimary" className={paragraphClassName} >
                        <Translate value="about:page_content:1" />
                    </Typography>
                    <Typography component="p" variant="body1" color="textPrimary" className={paragraphClassName} >
                        <Translate value="about:page_content:2" />
                    </Typography>
                    <Typography component="p" variant="body1" color="textPrimary" className={paragraphClassName} >
                        <Translate value="about:page_content:3" />
                    </Typography>
                    <Typography component="p" variant="body1" color="textPrimary" className={paragraphClassName} >
                        <Translate value="about:page_content:4" />
                    </Typography>
                    <Typography component="p" variant="body1" color="textPrimary" className={paragraphClassName} >
                        <Translate value="about:page_content:5" />
                    </Typography>
                    <div className={'my-3 d-flex justify-content-between align-items-center '+  flexRowClassName}>
                        <Typography component="p" variant="body1" color="textPrimary" className={'d-inline-block text-' + selectedLangWriteFrom} >
                            <Translate value="about:page_content:welcome" />
                        </Typography>
                    </div>
                </div>
            </div>
        </div>
    );
}
