import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Card as MuiCard, CardActionArea, CardActions, CardContent, CardMedia, Typography } from '@material-ui/core';

const useStyles = makeStyles({
    root: {
        width: 275,
        margin: 10,
        display: 'inline-block',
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

    return (
      <MuiCard className={classes.root}>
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

            <CardActions>
                {props.actions}
            </CardActions>
      </MuiCard>
    );
  }
