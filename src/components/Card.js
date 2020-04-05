import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import {
    Card as MuiCard,
    CardActionArea,
    CardActions,
    CardContent,
    CardMedia,
    Button,
    Typography
} from '@material-ui/core';

const useStyles = makeStyles({
    root: {
      maxWidth: 275,
      margin: 10,
      display: 'inline-flex',
    },
    media: {
      height: 180,
    },
  });

export default function Card(props) {
    const classes = useStyles();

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
                  {props.children}
              </CardContent>
  
              <FilledCardActions actions={props.actions} />
          </CardActionArea>
      </MuiCard>
    );
  }
  
/**
 * 
 */
function FilledCardActions(props) {
    let actions = [];
    if (!props.actions || props.actions.length <= 0) {
        return actions;
    }
      
    for (let action of props.actions) {
        actions.push((
            <Button size={action.size || 'small'} color={action.color || 'primary'}>
                {action.text}
            </Button>
        ));
    }
    return (
        <CardActions>
            {actions}
        </CardActions>
    );
}

