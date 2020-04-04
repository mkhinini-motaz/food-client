import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Card as MuiCard, CardActionArea, CardActions, CardContent, CardMedia, Button, Typography } from '@material-ui/core';

const useStyles = makeStyles({
  root: {
    maxWidth: 275,
    margin: 10,
    display: 'inline-block'
  },
  media: {
    height: 140,
  },
});

export default function Card(props) {
  const classes = useStyles();
  let actions = [];
  for (let action of props.actions) {
      actions.push((
        <Button size={action.size || 'small'} color={action.color || 'primary'}>
            {action.text}
        </Button>
      ));
  }

  return (
    <MuiCard className={classes.root}>
        <CardActionArea>
            <CardMedia
                className={classes.media}
                image={props.image}
                title={props.title}
            />
            <CardContent>
                <Typography gutterBottom variant="h5" component="h2">
                    {props.title}
                </Typography>
                <Typography variant="body2" color="textSecondary" component="p">
                    {props.text}
                </Typography>
            </CardContent>
        </CardActionArea>
        <CardActions>
            {actions}
        </CardActions>
    </MuiCard>

  );
}
