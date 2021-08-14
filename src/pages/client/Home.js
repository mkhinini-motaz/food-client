import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Slide, Typography } from "@material-ui/core";

import { fetchCategories } from "../../store/actions";
import Loader from "../../components/common/Loader";
import CategoryCardList from "../../components/category/CategoryCardList";
import Translate from "../../components/common/Translate";
import {BOX_SHADOW_CSS_RULE, COMPONENT_SHOW_DELAY} from "../../constants";

export default function Home(props) {
    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(fetchCategories({ orderBy: 'order', orderDirection: 'asc' }));
    }, [dispatch]);

    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const categoriesAreLoading = useSelector(state => state.CategoryReducer.categoriesAreLoading);
    const categories = useSelector(state => state.CategoryReducer.categories.data);

    const flexRowClassName   = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const paragraphClassName = 'color_white my-3 d-flex ' + flexRowClassName;

    let render;
    if (categoriesAreLoading) {
        render = <Loader />;
    } else if ( ! categoriesAreLoading && categories.length === 0) {
render = "no data"; // TODO: implement
    } else {
        render = <CategoryCardList categories={categories} />;
    }

    return (
        <div className="text-center">
            <div className={'mb-2 p-3 text-justify bg_soft_black'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <Slide direction="left" in={true} timeout={{ enter: COMPONENT_SHOW_DELAY * 4 }} mountOnEnter unmountOnExit>
                    <div className="mb-2 d-flex justify-content-center">
                        <Typography className="d-flex align-items-center text-center" variant="h3" component="h1" color="primary" >
                            Ghostchef
                        </Typography>
                    </div>
                </Slide>
                <Slide direction="right" in={true} timeout={{ enter: COMPONENT_SHOW_DELAY * 4 }} mountOnEnter unmountOnExit>
                    <Typography component="p" variant="body1" color="textSecondary" className={paragraphClassName} >
                        <Translate value="home:welcome:text" />
                    </Typography>
                </Slide>
                <Slide direction="left" in={true} timeout={{ enter: COMPONENT_SHOW_DELAY * 4 }} mountOnEnter unmountOnExit>
                    <Typography component="p" variant="body1" color="textSecondary" className={paragraphClassName} >
                        <Translate value="about:page_content:5" />
                    </Typography>
                </Slide>
            </div>
            {render}
        </div>
    );
}
