import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Card as MuiCard, CardActionArea, CardActions, CardContent, CardMedia, Typography } from '@material-ui/core';
import Grow from '@material-ui/core/Grow';

import { BOX_SHADOW_CSS_RULE } from "../../constants";

const useStyles = makeStyles({
    root: {
        width: 275,
        margin: 10,
        display: 'inline-block',
        boxShadow: BOX_SHADOW_CSS_RULE,
    },
    media: {
      height: 180,
      backgroundSize: 'contain'
    },
    cardActionArea: {
        height: 400,
    }
  });

export default function Card(props) {
    const classes = useStyles();
    const [ isShown, setIsShown ] = React.useState(false);

    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    return (
        <Grow in={isShown}>
            <MuiCard className={classes.root} >
                <CardActionArea className={classes.cardActionArea}
                    onClick={props.onClick}
                    disabled={props.disabled}
                >
                    <CardMedia
                        className={classes.media}
                        image={props.image}
                        title={props.title}
                    />

                    <CardContent>
                        <Typography gutterBottom variant="h5" component="h2">
                            {props.title}
                        </Typography>

                        {props.children}
                    </CardContent>
                </CardActionArea>

                {!props.actions || !props.bottomText ? '' :
                    <CardActions className={props.classes && props.classes.cardActions}>
                        {!props.bottomText ? '' :
                            <Typography className="w-100 text-break" color="primary" variant="h6" component="h6">
                                {props.bottomText}
                            </Typography>
                        }
                        {props.actions}
                    </CardActions>
                }
            </MuiCard>
        </Grow>
    );
  }
