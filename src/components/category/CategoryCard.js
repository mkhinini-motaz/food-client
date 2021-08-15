import React from 'react';
import { Typography } from '@material-ui/core';
import { useHistory } from "react-router-dom";

import CardWithImage from '../common/CardWithImage';
import { BASE_BACKEND_URL } from '../../constants'
import TranslateField from "../common/TranslateField";

export default function CategoryCard(props) {
    const history = useHistory();

    return (
        <CardWithImage
            title={<TranslateField value={props.category.name} />}
            image={BASE_BACKEND_URL + props.category.photo}
            onClick={() => history.push('/category/' + props.category.id + '/product', { category: props.category }) }
            showDelay={props.showDelay}
        >
            <Typography variant="body1" color="textSecondary" component="p">
                <TranslateField value={props.category.description} />
            </Typography>
        </CardWithImage>
    );
}
