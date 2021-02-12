import React from 'react';
import { useSelector } from 'react-redux'

export default function TranslateField(props) {
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    if (! props.value || ! props.field) {
        return <span></span>;
    }
    const fieldTranslations = props.value[props.field];
    return (<span>
        {fieldTranslations[selectedLang] || fieldTranslations[Object.keys(fieldTranslations)[0]]}
    </span>);
}
