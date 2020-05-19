import React from 'react';
import { useDispatch } from 'react-redux'
import { makeStyles } from '@material-ui/core/styles';
import { Avatar, Collapse, Divider, ListItem, ListItemText, ListItemAvatar, Typography } from '@material-ui/core';

import QuantityActionButton from '../common/QuantityActionButton';
import { setCartProduct } from '../../store/actions';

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
                    <React.Fragment>
                        <Typography
                            component="span"
                            variant="body2"
                            className={classes.inline}
                            color="textPrimary"
                        >
                            {!product.count ? '' : product.count + ' - '}
                            {product.total}
                        </Typography>
                    </React.Fragment>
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
                                    console.error('Confirm before removing product from cart not implemented, counter will not take the value 0')
                                    return true;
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