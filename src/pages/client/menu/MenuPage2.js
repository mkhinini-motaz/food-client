import React from 'react';
import { useSelector } from "react-redux";
import CategoryMenuItem from "../../../components/category/CategoryMenuItem";
import MenuPageWrapper from "./MenuPageWrapper";

export default function MenuPage2(props) {
    const categories             = useSelector(state => state.CategoryReducer.categories.data);

    const first2Categories  = [...categories.slice(0, 1), ...categories.slice(6, 7)];
    const second2Categories = categories.slice(4, 6);

    return (
        <MenuPageWrapper>
            <div className={'row w-100 p-5 '}>
                <div className={"py-3 col-6 d-flex flex-column justify-content-around "}>
                    {first2Categories.map((category, index) => <CategoryMenuItem key={'menu_page_2_first_categories_' + category.id} category={category} withDescription={index === 0} />)}
                </div>
                <div className={"py-3 col-6 d-flex flex-column justify-content-around "}>
                    {second2Categories.map(category => <CategoryMenuItem key={'menu_page_2_second_categories_' + category.id} category={category} withDescription />)}
                </div>
            </div>
        </MenuPageWrapper>
    );
};

