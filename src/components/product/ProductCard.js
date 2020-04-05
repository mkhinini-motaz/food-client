import React from 'react';
import { Typography } from '@material-ui/core';

import Card from '../Card';
import { baseBackendUrl } from '../../constants'

export default function ProductCard(props) {
// TODO: + and - actions
    const actions = [
        { text: 'aa', color: 'primary', size: 'small' }
    ];
    return (
        <Card title={props.product.name} image={baseBackendUrl + props.product.photo} disabled >
            <Typography variant="body2" color="textSecondary" component="p">
                {props.product.description}
            </Typography>
        </Card>
    );
}
