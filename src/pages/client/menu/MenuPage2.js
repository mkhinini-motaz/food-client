import React from 'react';
import { useSelector } from "react-redux";
import CategoryMenuItem from "../../../components/category/CategoryMenuItem";
import MenuPageWrapper from "./MenuPageWrapper";

export default function MenuPage2(props) {
    const categories             = useSelector(state => state.CategoryReducer.categories.data);

    const first2Categories  = [...categories.slice(4, 5), ...categories.slice(5, 6)];
    const second2Categories = categories.slice(3, 4);

    return (
        <MenuPageWrapper>
            <div className={'row w-100 p-5 '}>
                <div className={"py-3 col-6 d-flex flex-column justify-content-around "}>
                    {second2Categories.map(category => <CategoryMenuItem key={'menu_page_2_second_categories_' + category.id} category={category} />)}
                </div>

                <div className={"py-3 col-6 d-flex flex-column justify-content-around "}>
                    {first2Categories.map((category, index) => <CategoryMenuItem key={'menu_page_2_first_categories_' + category.id} category={category} />)}
                </div>
            </div>
        </MenuPageWrapper>
    );
};

