import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchMenuCategories, setLang } from "../../../store/actions";
import CategoryMenuItem from "../../../components/category/CategoryMenuItem";
import Loader from "../../../components/common/Loader";
import OptionGroupStandaloneMenuItem from "../../../components/product/OptionGroupStandaloneMenuItem";
import OptionGroupMenuItem from "../../../components/product/OptionGroupMenuItem";
import MenuPageWrapper from "./MenuPageWrapper";

export default function MenuPage1(props) {
    const dispatch = useDispatch();
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = ' flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse ' : ' ');

    const categories = useSelector(state => state.CategoryReducer.categories.data);

    useEffect(() => {
        dispatch(fetchMenuCategories({ shopId: props.shopId, orderBy: 'order', orderDirection: 'asc' }));
    }, [dispatch]);

    const first2Categories = categories.slice(1, 2);
    const second2Categories = categories.slice(2, 4);
    const firstTacosProduct = first2Categories[0] && first2Categories[0].products[0];
    const firstSandwichProduct = second2Categories[0] && second2Categories[0].products[0];
    const supplementOptionGroup = firstTacosProduct && (firstTacosProduct.option_groups || []).filter(optionGroup => optionGroup.options_are_billable)[0];
    const sandwichesOptionGroups = firstSandwichProduct?.option_groups.filter(optionGroup => optionGroup.id !== 3) || [];

    return (
        <MenuPageWrapper>
            <div className={"d-flex mt-5 mx-5 mb-3 w-100 " + flexRowClassName} >
                {first2Categories.map(category => <CategoryMenuItem key={'menu_page_1_first_categories_' + category.id} category={category} style={{ width: '35%' }} />)}
                <div className={"m-1"} style={{ borderRadius: '25px', width: '64%' }}>
                    {! supplementOptionGroup ? '' : <OptionGroupStandaloneMenuItem optionGroup={supplementOptionGroup} style={{ height: '100%' }} />}
                </div>
            </div>
            <div className={"d-flex row mb-5 mx-5 w-100 " + flexRowClassName}>
                {! second2Categories[0] ? '' :
                    <CategoryMenuItem key={'menu_page_1_second_categories_' + second2Categories[0]?.id}
                                      category={second2Categories[0] || {}}
                                      style={{ width: '25%' }}
                                      hideOptionGroups
                    />
                }

                <div className={"d-flex flex-column justify-content-between"} style={{ width: '49%' }} >
                    {sandwichesOptionGroups.map(optionGroup => optionGroup.options_are_billable ?
                        '' :
                        <OptionGroupStandaloneMenuItem key={'menu_page1_option_group_' + optionGroup?.id}  optionGroup={optionGroup || {}} />)
                    }
                </div>

                {! second2Categories[1] ? '' :
                    <CategoryMenuItem key={'menu_page_1_second_categories_' + second2Categories[1]?.id}
                                      category={second2Categories[1] || {}}
                                      style={{ width: '25%' }}
                                      hideOptionGroups
                    />
                }
            </div>
        </MenuPageWrapper>
    );
};

