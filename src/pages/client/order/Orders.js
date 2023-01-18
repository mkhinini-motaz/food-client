import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchOrders } from "../../../store/actions/order";
import Order from "../../../components/order/Order";
import Loader from "../../../components/common/Loader";
import { BOX_SHADOW_CSS_RULE } from "../../../constants";
import { Button, IconButton, Typography } from "@material-ui/core";
import Translate from "../../../components/common/Translate";
import ShoppingCartOutlinedIcon from '@material-ui/icons/ShoppingCartOutlined';
import { Link } from "react-router-dom";
import { Home } from "@material-ui/icons";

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
        output = <div className={'text-center p-2 border_radius_15 bg-white'} style={{ boxShadow: BOX_SHADOW_CSS_RULE }} >
            <ShoppingCartOutlinedIcon color={"disabled"} style={{ fontSize: '10rem' }} />
            <Typography variant="h4" component="h1" color="secondary" >
                <Translate value={"order:empty"} />
            </Typography>

            <Link to="/">
                <Button className={"w-50 p-0"} variant="outlined" color={"primary"} >
                    <div>
                        <IconButton className={"p-1"} color={"primary"}><Home fontSize="large"/></IconButton>
                    </div>
                    <div>
                        <Typography variant="body1" component="span" color={"primary"}>
                            <Translate value="common:home" />
                        </Typography>
                    </div>
                </Button>
            </Link>
        </div>
    } else {
        output = orders.map(order => <Order key={'order_card_' + order.id} order={order} showTotal />)
    }

    useEffect(() => { dispatch(fetchOrders({})); }, [ dispatch ]);
    return (
        <div className={"my-3 mx-2 justify-content-center d-flex flex-wrap " + flexRowClassName} >
            {output}
        </div>
    );
};

