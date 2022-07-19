import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchMenuCategories, setLang } from "../../../store/actions";
import CategoryMenuItem from "../../../components/category/CategoryMenuItem";
import OptionGroupStandaloneMenuItem from "../../../components/product/OptionGroupStandaloneMenuItem";
import MenuPageWrapper from "./MenuPageWrapper";
import Logo from "../../../components/common/Logo";

export default function MenuPage1(props) {
    const dispatch = useDispatch();
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName      = ' flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse ' : ' ');

    const categories = useSelector(state => state.CategoryReducer.categories.data);

    useEffect(() => {
        dispatch(fetchMenuCategories({ shopId: props.shopId, orderBy: 'order', orderDirection: 'asc' }));
    }, [dispatch]);

    const tacosCategory = categories.filter((category) => category.name.fr === 'Tacos')[0];
    const first2Categories = categories.slice(0, 1);
    const second2Categories = categories.slice(1, 2);
    const firstTacosProduct = tacosCategory && tacosCategory.products[0];
    const firstSandwichProduct = second2Categories[0] && second2Categories[0].products[0];
console.log('firstSandwichProduct : ', firstSandwichProduct)
    const supplementOptionGroup = firstTacosProduct && (firstTacosProduct.option_groups || []).filter(optionGroup => optionGroup.name.fr === 'Supplément')[0];
    const sauceOptionGroup = firstSandwichProduct?.option_groups.filter(optionGroup => optionGroup.name.fr === 'Sauce')[0];

    if (tacosCategory) {
        tacosCategory.products[0].option_groups = tacosCategory.products[0].option_groups.filter(optionGroup => 4 !== optionGroup.id);
    }

    return (
        <MenuPageWrapper>
            <div className={"d-flex w-100 " + flexRowClassName} >
                {! tacosCategory ? '' : <CategoryMenuItem key={'menu_page_1_first_categories_' + tacosCategory.id} category={tacosCategory} style={{ width: '49%' }} hideOptionGroups />}
                <div className={"m-1"} style={{ borderRadius: '25px', width: '49%' }}>
                    {! second2Categories[0] ? '' :
                        <CategoryMenuItem key={'menu_page_1_second_categories_' + second2Categories[0]?.id}
                                          category={second2Categories[0] || {}}
                                          style={{ height: '100%' }}
                                          hideOptionGroups
                        />
                    }
                </div>
            </div>
{/*

            <div className={"d-flex row w-100 " + flexRowClassName}>
                <div style={{ width: '69%' }}>
                    <Logo />
                </div>
                <div className={"d-flex flex-column justify-content-between h-100"} style={{ width: '69%' }} >
                    {! sauceOptionGroup ? '' : <OptionGroupStandaloneMenuItem key={'menu_page1_option_group_' + sauceOptionGroup?.id}  optionGroup={sauceOptionGroup || {}} />}

                    {/*
                    {! supplementOptionGroup ? '' : <OptionGroupStandaloneMenuItem optionGroup={supplementOptionGroup} style={{ height: '100%' }} />}
*/}
{/*
                </div>
            </div>
*/}
        </MenuPageWrapper>
    );
    };

