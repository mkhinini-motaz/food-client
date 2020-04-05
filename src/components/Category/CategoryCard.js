import React from 'react';
import { Typography } from '@material-ui/core';
import { useHistory } from "react-router-dom";

import Card from '../Card';
import { baseBackendUrl } from '../../constants'

export default function CategoryCard(props) {
    const history = useHistory();

    return (
        <Card title={props.category.name} image={baseBackendUrl + props.category.photo}
            onClick={() => {
                console.log('press', history)
                history.push('/category/' + props.category.id + '/product')
            }}  >
            <Typography variant="body2" color="textSecondary" component="p">
                {props.category.description}
            </Typography>
        </Card>
    );
}
