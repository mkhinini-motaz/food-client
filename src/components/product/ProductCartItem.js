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
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    const flexRowClassName = 'flex-row' + (selectedLangWriteFrom === 'right' ? '-reverse' : '');
    const quantityActionButtonFlexRowClassName = selectedLangWriteFrom === 'right' ? 'd-flex flex-row-reverse justify-content-end' : '';

    return (
        <Collapse in={isShown}>
            <ListItem className={flexRowClassName}>
                <ListItemAvatar>
                    {!product.photo ? <span></span> : <Avatar alt="Remy Sharp" src={product.photo} />}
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
                        {!product.count ? '' : <span>{product.count}</span>}
                        {!product.count ? '' : <span className="mx-1">-</span>}
                        <span>{product.total}</span>
                    </Typography>
                }
                />

                {!product.photo ? '' :
                    <ListItemText
                        primary={<QuantityActionButton
                            key={'product-cart-item-' + product.id + '-quantity-action-button'}
                            classes={{ root: quantityActionButtonFlexRowClassName }}
                            count={product.count}
                            hideCount
                            textAlign={selectedLangWriteFrom === 'left' ? 'right' : 'left'}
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