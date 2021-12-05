import React, { useEffect } from 'react'
import io from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import {BASE_WS_URL, SHOP_ID} from "../../../constants";
import { fetchClientProfile, fetchMenuCategories, setLang } from "../../../store/actions";
import Loader from "../../../components/common/Loader";

export default function MenuPageWrapper(props) {
    const dispatch = useDispatch();
    const shopMenuDisplayedLang = useSelector(state => state.ShopReducer.shop?.menu_displayed_lang);

    const socket = io(BASE_WS_URL, { transports : ['websocket'] });
    useEffect(() => {
        dispatch(fetchMenuCategories({ shopId: props.shopId, orderBy: 'order', orderDirection: 'asc' }));

        socket.on('menu_update', (payload) => {
            dispatch(fetchMenuCategories({ shopId: props.shopId, orderBy: 'order', orderDirection: 'asc' }));
        });

        socket.on('menu_lang_update', (payload) => {
            dispatch(fetchClientProfile({ shopId: props.shopId, orderBy: 'order', orderDirection: 'asc' }));
        });
        socket.emit('menu-connect', { shopId: SHOP_ID });
    }, [dispatch])

    useEffect(() => {
        if (shopMenuDisplayedLang) {
            setLang(shopMenuDisplayedLang)
        }
    }, [shopMenuDisplayedLang]);

    const categoriesAreLoading = useSelector(state => state.CategoryReducer.categoriesAreLoading);

    if (categoriesAreLoading) {
        return <div className={'d-flex align-items-center justify-content-center h-100 w-100'} style={{ backgroundColor: '#222' }} >
            <Loader size={500} />
        </div>;
    }

    return (
        <div className={"p-5 row w-100 h-100"} style={{ backgroundColor: '#222' }} >
            {props.children}
        </div>
    );
}
