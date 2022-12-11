import React, { useEffect } from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Card as MuiCard, CardActionArea, CardActions, CardContent, Typography } from '@material-ui/core';
import Grow from '@material-ui/core/Grow';

import { BOX_SHADOW_CSS_RULE, IMAGE_WITH_TEXT_TINT } from "../../constants";

export default function CardWithImage(props) {
    const classes = makeStyles({
        root: {
            position: 'relative',
            width: 275,
            margin: 10,
            display: 'inline-block',
            boxShadow: BOX_SHADOW_CSS_RULE,
            borderRadius: '15px',
        },
        media: {
            height: '100%',
            background: IMAGE_WITH_TEXT_TINT + ', url(' + props.image + ');',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '15px',
        },
        titleContainer: {
            position: 'absolute',
            top: 0,
            left: 0,
            display: 'flex',
            width: '100%',
            height: '100%',
            alignItems: 'center',
        },
        title: {
            color: 'white',
            width: '90%',
            marginLeft: '5%',
            textAlign: 'center',
        },
        cardActionArea: {
            height: 150,
        },
    })();
    const [ isShown, setIsShown ] = React.useState(false);

    useEffect(() => {
        const timeoutId = setTimeout(() => { setIsShown(() => true); }, 500 + props.showDelay);
        return () => clearTimeout(timeoutId);
    }, []);

    return (
        <Grow in={isShown}>
            <MuiCard className={classes.root} >
                <CardActionArea className={classes.cardActionArea}
                    onClick={props.onClick}
                    disabled={props.disabled}
                >
                    <div className={classes.media + ' mx-2 mt-2'} />

                    <CardContent className={classes.content}>
                        <div className={classes.titleContainer} >
                            <Typography className={classes.title} gutterBottom variant="h4" component="h2">
                                {props.title}
                            </Typography>
                        </div>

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
