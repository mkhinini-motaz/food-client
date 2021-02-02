import React from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Avatar, Collapse, Divider, ListItem, ListItemText, ListItemAvatar, Typography } from '@material-ui/core';

import QuantityActionButton from '../common/QuantityActionButton';
import Translate from "../common/Translate";
import { setCartProductTypeFixed, showConfirmDialog } from '../../store/actions';

export default function Product(props) {
    const dispatch = useDispatch();
    const { product, hideDivider } = props;
    const [ isShown, setIsShown ] = React.useState(false);
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const quantityActionButtonFlexRowClassName = selectedLangWriteFrom === 'right' ? 'd-flex flex-row-reverse justify-content-end' : '';

    return (
        <Collapse in={isShown}>
            <ListItem className={flexRowClassName + ' ' + props.className}>
                <ListItemAvatar>
                    {!product.photo ? <span></span> : <Avatar alt="product" src={product.photo} />}
                </ListItemAvatar>
                <ListItemText
                primary={product.name}
                className={'d-inline text-' + selectedLangWriteFrom + ' ' + flexRowClassName}
                secondary={
                    <Typography
                        component="span"
                        variant="body2"
                        color="textPrimary"
                        className={'d-flex ' + flexRowClassName}
                    >
                        {! product.product_count ? '' : <span>{product.product_count}</span>}
                        {! product.product_count ? '' : <span className="mx-1">-</span>}
                        <span>{product.total}</span>
                    </Typography>
                }
                />

                {!product.photo ? '' :
                    <ListItemText
                        primary={<QuantityActionButton
                            key={'product-cart-item-' + product.id + '-quantity-action-button'}
                            classes={{ root: quantityActionButtonFlexRowClassName }}
                            count={product.product_count}
                            hideCount
                            textAlign={selectedLangWriteFrom === 'left' ? 'right' : 'left'}
                            onClick={newValue => {
                                if (newValue === 0) {
                                    return dispatch(showConfirmDialog({
                                        title: <Translate value={"product:delete:confirm:title"}/>,
                                        content: <Translate value={"product:delete:confirm:content"}/>,
                                        onConfirm: () => {
                                            return dispatch(setCartProductTypeFixed({ product_id: product.id, product_count: newValue }));
                                        },
                                    }));
                                }
                                return dispatch(setCartProductTypeFixed({ product_id: product.id, product_count: newValue }))
                            }}
                        />}
                    />
                }
            </ListItem>
            {hideDivider ? '' : <Divider variant="inset" component="li" />}
      </Collapse>
    );
}
// TODO: add confirmation to quantityActionButton on click callback
