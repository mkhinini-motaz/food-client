import React from 'react';
import { useSelector } from "react-redux";
import CategoryMenuItem from "../../../components/category/CategoryMenuItem";
import MenuPageWrapper from "./MenuPageWrapper";

export default function MenuPage2(props) {
    const categories             = useSelector(state => state.CategoryReducer.categories.data);

    let pizzaCategory = categories.slice(2, 3).pop() || {};
    const PizzaProductsSecondChunk = pizzaCategory?.products?.slice(8, 20);
    pizzaCategory = { ...pizzaCategory, products: pizzaCategory?.products?.slice(0, 8) };
    let first2Categories  = [...categories.slice(3, 4)];
    if (!! pizzaCategory.products) {
        first2Categories = [ {...pizzaCategory, products: PizzaProductsSecondChunk}, ...first2Categories];
    }
console.log('#####', pizzaCategory)
    return (
        <MenuPageWrapper>
            <div className={'row w-100 '}>
                <div className={"col-6 d-flex flex-column justify-content-around "}>
                    {! pizzaCategory.products ? '' :
                        <CategoryMenuItem key={'menu_page_2_second_categories_' + pizzaCategory.id} category={pizzaCategory} />
                    }
                </div>

                <div className={"col-6 d-flex flex-column justify-content-around "}>
                    {first2Categories.map((category, index) => <CategoryMenuItem key={'menu_page_2_first_categories_' + category.id} category={category} />)}
                </div>
            </div>
        </MenuPageWrapper>
    );
};

