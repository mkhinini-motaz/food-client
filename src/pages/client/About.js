import React from 'react';
import { useSelector } from "react-redux";

import Translate from "../../components/common/Translate";
import { Typography } from "@material-ui/core";
import { BOX_SHADOW_CSS_RULE } from "../../constants";

export default function About(props) {
    const selectedLangWriteFrom   = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName        = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const paragraphClassName      = 'my-3 d-flex ' + flexRowClassName;

    return (
        <div className="container-fluid mt-4">
            <div className={'row p-3 mx-2 bg-white border_radius_15'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <div className='col-12 text-justify' style={{ position: 'relative' }}>
                    <div className="mb-2 d-flex justify-content-center">
                        <Typography className="d-flex align-items-center text-center" variant="h3" component="h1" color="primary" >
                            Ghostchef
                        </Typography>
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
                        <div className="d-inline-block p-2" style={{ backgroundColor: '#666', borderRadius: '50%', marginTop: '-0.8rem' }}>
                            <img width="100px" height="60px" src="/img/ghost1.svg" alt="logo"/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
