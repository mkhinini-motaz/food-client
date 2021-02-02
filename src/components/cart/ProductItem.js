import React from 'react';

import { makeStyles } from "@material-ui/core/styles";
import { Favorite, FavoriteBorder } from '@material-ui/icons';
import { Typography, Checkbox } from '@material-ui/core';

import {BASE_BACKEND_URL, COLOR_RED} from "../../constants";
import Grow from "@material-ui/core/Grow/Grow";

const useStyles = makeStyles({
    root: {
        '&:hover': { backgroundColor: 'transparent', },
    },
    icon: {
        borderRadius: 3,
        width: 40,
        height: 40,
        color: COLOR_RED,
        '$root.Mui-focusVisible &': {
            outline: '2px auto rgba(19,124,189,.6)',
            outlineOffset: 2,
        },
    },
});

export default function ProductItem(props) {
    const classes = useStyles();
    const [ isShown, setIsShown ] = React.useState(false);
    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    return (
        <Grow in={isShown}>
            <div className="my-2 mx-2 row">
                <div className="col-4 mb-2">
                    <img className="w-100 rounded" style={{ height: '160px' }} src={BASE_BACKEND_URL + props.productItem.photo} alt={props.productItem.name} />
                </div>
                <div className="col-8 p-2">
                    <div>
                        <Typography variant="h6" component="h4" color="primary">
                            {props.productItem.name}
                        </Typography>
                    </div>
                    <div>
                        {props.productItem.description}
                    </div>
                    <div className="ml-3">
                        <Checkbox
                            onChange={(event) => props.onChange(event.target.checked)}
                            className={classes.root}
                            checked={props.isSelected}
                            icon={<FavoriteBorder className={classes.icon} />}
                            checkedIcon={<Favorite className={classes.icon} />}
                        />
                    </div>
                </div>
            </div>
        </Grow>
    );
}
