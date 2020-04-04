import React from 'react';
import { Typography } from '@material-ui/core';

import Card from '../Card';

export default function CategoryCard(props) {
    return (
        <Card title={props.category.name} image={props.category.photo} >
            <Typography variant="body2" color="textSecondary" component="p">
                {props.category.description}
            </Typography>
        </Card>
    );
}
