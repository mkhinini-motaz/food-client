import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Card as MuiCard, CardActionArea, CardActions, CardContent, CardMedia, Typography } from '@material-ui/core';
import Grow from '@material-ui/core/Grow';

import { BOX_SHADOW_CSS_RULE } from "../../constants";

export default function Card(props) {
    const classes = makeStyles({
        root: {
            position: 'relative',
            width: 275,
            margin: 10,
            display: 'inline-block',
            boxShadow: BOX_SHADOW_CSS_RULE,
            borderRadius: '5%',
        },
        media: {
            height: '59%',
            background: 'linear-gradient(rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.4)), url(' + props.image + ');',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '5%',
        },
        title: {
            color: 'white',
            position: 'absolute',
            width: '100%',
            textAlign: 'center',
            top: '45%',
            left: 0,
        },
        cardActionArea: {
            height: 350,
        },
    })();
    const [ isShown, setIsShown ] = React.useState(false);

    setTimeout(() => { setIsShown((previousIsShown) => true); }, 500 + props.showDelay);

    return (
        <Grow in={isShown}>
            <MuiCard className={classes.root} >
                <CardActionArea className={classes.cardActionArea}
                    onClick={props.onClick}
                    disabled={props.disabled}
                >
                    <div className={classes.media + ' mx-2'} />

                    <CardContent>
                        <Typography className={classes.title} gutterBottom variant="h5" component="h2">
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
