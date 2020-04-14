import React from 'react';
import { CircularProgress } from '@material-ui/core';

export default function Card(props) {
    return (
        <div className="h-100 pt-5">
            <CircularProgress size={350} className="mt-5" />
        </div>
    );
  }
