import React from 'react';
import { useSelector } from 'react-redux'

export default function TranslateField(props) {
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    return (<span>
        {props.value[props.field][selectedLang] || Object.values(props.value[props.field])[0]}
    </span>);
}
