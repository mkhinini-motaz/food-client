import React from 'react';
import { useSelector } from 'react-redux'

export default function TranslateField(props) {
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);
    if (! props.value || ! props.field) {
        return <span></span>;
    }
    const fieldTranslations = props.value[props.field];
console.log('11 field : ', fieldTranslations)
console.log('22 selected lang: ', fieldTranslations[selectedLang])
console.log('33 fallback : ', fieldTranslations[Object.keys(fieldTranslations)[0]])
    return (<span>
        {fieldTranslations[selectedLang]}
    </span>);
}
