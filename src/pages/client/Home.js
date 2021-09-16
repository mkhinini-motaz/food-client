import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Slide, Typography } from "@material-ui/core";

import { fetchShops } from "../../store/actions";
import Loader from "../../components/common/Loader";
import ShopList from "../../components/shop/ShopList";
import Translate from "../../components/common/Translate";
import { BOX_SHADOW_CSS_RULE, TRANSITION_DURATION } from "../../constants";

export default function Home(props) {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchShops({ orderBy: 'created_at', orderDirection: 'asc' }));
    }, [dispatch]);

    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const shopsAreLoading = useSelector(state => state.ShopReducer.shopsAreLoading);
    const shops = useSelector(state => state.ShopReducer.shops.data);

    const flexRowClassName   = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const paragraphClassName = 'color_white my-3 d-flex ' + flexRowClassName;

    let render;
    if (shopsAreLoading) {
        render = <Loader />;
    } else if ( ! shopsAreLoading && shops.length === 0) {
render = "no data"; // TODO: implement
    } else {
        render = <ShopList shops={shops} />;
    }

    return (
        <div className="text-center">
            <div className={'mb-2 p-3 text-justify bg_soft_black'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <Slide direction="left" in={true} timeout={TRANSITION_DURATION} mountOnEnter unmountOnExit>
                    <div className="mb-2 d-flex justify-content-center">
                        <Typography className="d-flex align-items-center text-right" variant="h3" component="h1" color="primary" >
                            Ghostchef
                        </Typography>
                    </div>
                </Slide>
                <Slide direction="right" in={true} timeout={TRANSITION_DURATION} mountOnEnter unmountOnExit>
                    <Typography component="p" variant="body1" color="textSecondary" className={paragraphClassName} >
                        <Translate value="home:welcome:text" />
                    </Typography>
                </Slide>
                <Slide direction="left" in={true} timeout={TRANSITION_DURATION} mountOnEnter unmountOnExit>
                    <Typography component="p" variant="body1" color="textSecondary" className={paragraphClassName} >
                        <Translate value="about:page_content:5" />
                    </Typography>
                </Slide>
            </div>
            {render}
        </div>
    );
}
