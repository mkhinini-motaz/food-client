import React from 'react';
import { CircularProgress } from '@material-ui/core';
import { makeStyles } from '@material-ui/core/styles';

import { menuColor } from '../constants';

export default function Card(props) {
    const styles = makeStyles((theme) => ({
        loader: {
          color: menuColor,
        },
      }))();

    
    return (
        <div className="h-100 pt-5">
            <CircularProgress size={350} className="mt-5" className={styles.loader} />
        </div>
    );
  }
