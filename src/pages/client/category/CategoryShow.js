import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { useHistory } from "react-router-dom";

import { fetchProducts } from '../../../store/actions'
import ProductCardList from '../../../components/product/ProductCardList';
import Loader from '../../../components/common/Loader';
import Pagination from '../../../components/common/Pagination';
import { BOX_SHADOW_CSS_RULE, TRANSITION_DURATION } from "../../../constants";
import { Slide, Typography } from "@material-ui/core";
import TranslateField from "../../../components/common/TranslateField";

export default function CategoryShow(props) {
    const dispatch = useDispatch();
    const history = useHistory();
    const { categoryId } = props;
    const category = history.location.state.category;
    useEffect(() => dispatch(fetchProducts({ categoryId, orderBy: 'order', orderDirection: 'asc' })), [dispatch]);

    const productsAreLoading = useSelector(state => state.ProductReducer.productsAreLoading);
    const productsInfo = useSelector(state => state.ProductReducer.products);
    const currentPage  = productsInfo.currentPage;
    const lastPage     = productsInfo.lastPage;
    const products     = productsInfo.data;

    const selectedLangWriteFrom        = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const reverseSelectedLangWriteFrom = selectedLangWriteFrom === 'left' ? 'right' : 'left';

    const titleClassName     = 'text_align_initial d-flex justify-content-' + (selectedLangWriteFrom === 'left' ? 'start' : 'end');
    const flexRowClassName   = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const paragraphClassName = 'color_white my-2 d-flex ' + flexRowClassName;

    let render;
    if (productsAreLoading) {
        render = <Loader />;
    } else if (! productsAreLoading && products.length === 0) {
render = 'no data'; // TODO: implement
    } else {
        render = (
            <div>
                <ProductCardList products={products}  key={'category-show-product-card-list'} />
                {lastPage === 1 ? '' :
                    <Pagination currentPage={currentPage} lastPage={lastPage} onChange={(event, page) => dispatch(fetchProducts({ categoryId, page }))} />
                }
            </div>
        );
    }

    return (
        <div>
            <div className={'mb-2 p-3 text-justify bg_soft_black'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }}>
                <Slide direction={reverseSelectedLangWriteFrom} in={true} timeout={TRANSITION_DURATION} mountOnEnter unmountOnExit>
                    <Typography className={titleClassName} variant="h4" component="h1" color="primary" >
                        <TranslateField value={category.name} />
                    </Typography>
                </Slide>
                <Slide direction={selectedLangWriteFrom} in={true} timeout={TRANSITION_DURATION} mountOnEnter unmountOnExit>
                    <Typography className={paragraphClassName} component="p" variant="body1" color="textSecondary" >
                        <TranslateField value={category.description} />
                    </Typography>
                </Slide>
            </div>
            <div className={'container-fluid text-center'}>
                {render}
            </div>
        </div>
    );
}
