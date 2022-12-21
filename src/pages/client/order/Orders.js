import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../../store/actions/order";
import Order from "../../../components/order/Order";
import Loader from "../../../components/common/Loader";
import { BOX_SHADOW_CSS_RULE } from "../../../constants";
import { Typography } from "@material-ui/core";
import Translate from "../../../components/common/Translate";

export default function Orders(props) {
    const dispatch = useDispatch();
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    const flexRowClassName = selectedLangWriteFrom === 'right' ? 'flex-row-reverse ' : ' ';
    const orders = useSelector(state => state.OrderReducer.orders.data);
    const ordersAreLoading = useSelector(state => state.OrderReducer.ordersAreLoading);

    let output = '';
    if (ordersAreLoading) {
        output = <Loader />
    } else if (! ordersAreLoading && orders.length === 0) {
        output = <div className={' p-2 border_radius_15 bg_white'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
            <Typography variant="h4" component="h1" color="primary" >
                <Translate value={"order:empty"} />
            </Typography>
        </div>
    } else {
        output = orders.map(order => <Order key={'order_card_' + order.id} order={order} showTotal />)
    }

    useEffect(() => { dispatch(fetchOrders({})); }, [ dispatch ]);
    return (
        <div className={"my-3 mx-2 text-center d-flex flex-wrap " + flexRowClassName} >
            {output}
        </div>
    );
};

