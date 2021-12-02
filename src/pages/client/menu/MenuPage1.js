import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchMenuCategories, setLang } from "../../../store/actions";
import CategoryMenuItem from "../../../components/category/CategoryMenuItem";
import { availableLangs } from "../../../i18n";

export default function MenuPage1(props) {
    const dispatch = useDispatch();

    const categories = useSelector(state => state.CategoryReducer.categories.data);

    useEffect(() => {
        dispatch(fetchMenuCategories({ shopId: props.shopId, orderBy: 'order', orderDirection: 'asc' }));
    }, [dispatch]);

    const first2Categories = categories.slice(0, 2);
    const second2Categories = categories.slice(2, 4);

    return (
        <div className={"p-4 row"} style={{ height: '100vh', width: '100wh' }}>
            <div className={"d-flex m-2 "}>
                {first2Categories.map(category => <CategoryMenuItem key={'menu_page_1_first_categories_' + category.id} category={category} />)}
            </div>
            <div className={"d-flex m-2 "}>
                {second2Categories.map(category => <CategoryMenuItem key={'menu_page_1_second_categories_' + category.id} category={category} />)}
            </div>
        </div>
    );
};

