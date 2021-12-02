import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories, setLang } from "../../../store/actions";
import CategoryMenuItem from "../../../components/category/CategoryMenuItem";
import { availableLangs } from "../../../i18n";

export default function MenuPage2(props) {
    const dispatch = useDispatch();

    const categories = useSelector(state => state.CategoryReducer.categories.data);

    useEffect(() => {
        dispatch(fetchCategories({ shopId: props.shopId, orderBy: 'order', orderDirection: 'asc' }));
    }, [dispatch]);

    const first2Categories = categories.slice(4, 6);
    const second2Categories = categories.slice(6, 8);

    return (
        <div className={"px-2 py-3 row"} style={{ height: '100vh', width: '100wh' }}>
            <div className={"py-3 col-6 d-flex flex-column justify-content-start"}>
                {first2Categories.map(category => <CategoryMenuItem key={'menu_page_2_first_categories_' + category.id} category={category} />)}
            </div>
            <div className={"py-3 col-6 d-flex flex-column justify-content-start"}>
                {second2Categories.map(category => <CategoryMenuItem key={'menu_page_2_second_categories_' + category.id} category={category} />)}
            </div>
        </div>
    );
};

