import React from 'react';
import { Typography } from '@material-ui/core';
import { useHistory } from "react-router-dom";

import CardWithImage from '../common/CardWithImage';
import TranslateField from "../common/TranslateField";
import { BASE_BACKEND_URL, } from '../../constants'

export default function ShopShow(props) {
    const history = useHistory();
    const { shop } = props;

    return (
        <CardWithImage
            title={shop.name}
            image={BASE_BACKEND_URL + shop.photo}
            showDelay={props.showDelay}
            style={{backgroundColor: "#f5952f"}}
            onClick={() => history.push('/shop/' + shop.id, { shop }) }
        >
            <Typography variant="body1" color="textSecondary" component="p">
                <TranslateField value={shop.description} />
            </Typography>
        </CardWithImage>
    );
}
