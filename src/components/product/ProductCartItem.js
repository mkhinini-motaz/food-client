import React from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { makeStyles } from '@material-ui/core/styles';
import { Avatar, Collapse, Divider, ListItem, ListItemText, ListItemAvatar, Typography } from '@material-ui/core';

import QuantityActionButton from '../common/QuantityActionButton';
import { setCartProduct, showConfirmDialog } from '../../store/actions';
import { translate } from '../../i18n';

const useStyles = makeStyles((theme) => ({
    inline: {
      display: 'inline',
    },
}));

export default function ProductCartItem(props) {
    const dispatch = useDispatch();
    const classes = useStyles();
    const { product, hideDivider } = props;
    const [ isShown, setIsShown ] = React.useState(false);
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    return (
        <Collapse in={isShown}>
            <ListItem alignItems="flex-start">
                <ListItemAvatar>
                    {!product.photo ? <span></span> : <Avatar alt="Remy Sharp" src={product.photo} />}
                </ListItemAvatar>
                <ListItemText
                primary={product.name}
                secondary={
                    <Typography
                        component="span"
                        variant="body2"
                        className={classes.inline}
                        color="textPrimary"
                    >
                        {!product.count ? '' : product.count + ' - '}
                        {product.total}
                    </Typography>
                }
                />

                {!product.photo ? '' :
                    <ListItemText
                        primary={<QuantityActionButton
                            key={'product-cart-item-' + product.id + '-quantity-action-button'}
                            count={product.count}
                            hideCount
                            className="ml-auto mr-0"
                            textAlign="right"
                            onClick={newValue => {
                                if (newValue === 0) {
                                    return dispatch(showConfirmDialog({
                                        title: translate('product:delete:confirm:title', selectedLang),
                                        content: translate('product:delete:confirm:content', selectedLang),
                                        onConfirm: () => {
                                            dispatch(setCartProduct({ product_id: product.id, count: newValue }));
                                        },
                                    }));
                                }
                                return dispatch(setCartProduct({ product_id: product.id, count: newValue }))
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