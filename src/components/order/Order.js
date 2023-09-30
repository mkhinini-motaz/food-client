import React from 'react';
import { useSelector } from "react-redux";
import { Chip, Divider, makeStyles, Typography } from "@material-ui/core";
import PhoneInTalkIcon from '@material-ui/icons/PhoneInTalk';

import OrderStatus from "./OrderStatus";
import ProductList from "./ProductList";
import Total from "./Total";
import Translate from "../common/Translate";
import { BOX_SHADOW_CSS_RULE, COLOR_PRIMARY, SOURCES, STATUS_NEW, TYPES, } from "../../constants";
import { formatLocalPhoneNumber, formatDateTime } from "../../utils";
import TranslateField from "../common/TranslateField";

export default function Order(props) {
    const { order, showTotal = false, showProductPhotos = false } = props;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    const products = order?.choices.map(choice => ({ ...choice.product, options: choice.options, options_str: choice.options_str, product_count: choice.product_count }));

    const classes = makeStyles({
        orderCardRoot: {
            height: '100%',
            position: 'relative',
            backgroundColor: 'white',
        },
        orderShopName: {
            backgroundColor: COLOR_PRIMARY,
            color: 'white',
            zIndex: 3,
            textAlign: 'center',
            padding: 5,
            width: '100%',
            fontSize: '17px',
            fontWeight: '700',
            borderRadius: '15px 15px 0 0',
        },
    })();

    const flexRowClassName = ' flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse ' : ' ');

    return (
        <div className={"col-12 col-sm-6 col-md-4 col-lg-3 p-2"}>
            <div className={classes.orderCardRoot + ' border_radius_15'}
                 style={{ boxShadow: BOX_SHADOW_CSS_RULE }}
                 key={'order_details_' + order.id}
            >
                <div className={classes.orderShopName}>
                    <TranslateField value={order.shop.description} />
                </div>

                <div className={'p-2'}>
                    <div className={'px-2'} >
                        <Typography variant="h5" component="h5" className={'my-2'} align={selectedLangWriteFrom}>
                            <Translate value={"common:order"} />
                            <span className={"mx-2"}>:</span>
                            <span>{String(order.id).slice(-2).padStart(2, '0')}</span>
                        </Typography>
                    </div>

                    <div className={'px-2 d-flex align-items-center justify-content-between ' + flexRowClassName}>
                        {order.status === STATUS_NEW ? '' :
                            <OrderStatus order={order} key={'order_status_' + order.id} inline />
                        }
                    </div>

                    <div className={'px-2'} >
                        <Typography variant="h5" component="h5" className={'my-2'} align={selectedLangWriteFrom}>
                            {formatDateTime(order.created_at)}
                        </Typography>
                    </div>

                    <Divider className={"my-2"} />

                    <div className={'px-2 d-flex align-items-center ' + flexRowClassName}>
                        <Translate value={"order:source"}/>
                        <span className={'mx-2'}>:</span>
                        <Translate value={SOURCES[order.source]}/>
                    </div>

                    <Divider className={"my-2"} />

                    <div className={'px-2 d-flex align-items-center ' + flexRowClassName}>
                        <Translate value={"order:type"}/>
                        <span className={'mx-2'}>:</span>
                        <Translate value={TYPES[order.type]}/>
                    </div>

                    <div>
                        {! order.additional_note ? '' : <>
                            <Divider className={"my-2"} />
                            <div className={"px-2"}>
                                <Typography component={'h4'} >{order.additional_note}</Typography>
                            </div>
                        </>}
                    </div>

                    <Divider className={"my-2"} />

                    {! order.associated_phone ? '' :
                        <div className={'px-2 mt-3 text-' + selectedLangWriteFrom}>
                            <a href={'tel:' + formatLocalPhoneNumber(order.associated_phone).replaceAll(' ', '')} style={{ textDecoration: 'none' }}>
                                <Chip className="pl-2 h-auto"
                                      icon={<PhoneInTalkIcon />}
                                      style={{ backgroundColor: '#78c6a3', cursor: 'pointer' }}
                                      label={<Typography variant="h6" color="primary" component="span" className="font-weight-bold m-1 white_space_pre_wrap" >
                                          {formatLocalPhoneNumber(order.associated_phone)}
                                      </Typography>}
                                />
                            </a>
                        </div>
                    }

                    <ProductList products={products}
                                 showProductPhotos={showProductPhotos}
                                 orderType={order.type}
                                 deliveryFee={order.delivery_fee}
                                 detailedView />

                    <Total order={order} />
                </div>
            </div>
        </div>
    );
}
