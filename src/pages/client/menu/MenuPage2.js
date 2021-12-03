import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, setLang } from "../../../store/actions";
import CategoryMenuItem from "../../../components/category/CategoryMenuItem";
import { availableLangs } from "../../../i18n";
import Loader from "../../../components/common/Loader";

export default function MenuPage2(props) {
    const dispatch = useDispatch();

    const categories = useSelector(state => state.CategoryReducer.categories.data);
    const categoriesAreLoading = useSelector(state => state.CategoryReducer.categoriesAreLoading);

    useEffect(() => {
        dispatch(fetchCategories({ shopId: props.shopId, orderBy: 'order', orderDirection: 'asc' }));
    }, [dispatch]);

    const first2Categories = [ ...categories.slice(0, 1), ...categories.slice(4, 5) ];
    const second2Categories = categories.slice(5, 8);

    if (categoriesAreLoading) {
        return <div className={'d-flex align-items-center justify-content-center h-100 w-100'}>
            <Loader size={600} />
        </div>;
    }

    return (
        <div className={"px-5 row"} style={{ height: '100vh', width: '100wh' }}>
            <div className={"py-3 col-6 d-flex flex-column justify-content-around"}>
                {first2Categories.map(category => <CategoryMenuItem key={'menu_page_2_first_categories_' + category.id} category={category} />)}
            </div>
            <div className={"py-3 col-6 d-flex flex-column justify-content-around"}>
                {second2Categories.map(category => <CategoryMenuItem key={'menu_page_2_second_categories_' + category.id} category={category} />)}
            </div>
        </div>
    );
};

