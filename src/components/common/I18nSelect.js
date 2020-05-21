import React from 'react';
import { Button, FormControl, MenuItem, Select } from '@material-ui/core';
import { useSelector, useDispatch } from 'react-redux'

import { setLang } from '../../store/actions';
import { availableLangs } from '../../i18n';

export default function Pagination(props) {
    const dispatch = useDispatch();
    const [ isSelectOpen, setIsSelectOpen ] = React.useState(false);
    const selectedLang = useSelector(state => state.I18nReducer.selectedLang);

    let menuItems = [];
    for (let lang in availableLangs) {
        menuItems.push(<MenuItem key={'i18n-select-item-' + lang} value={lang}>{availableLangs[lang].name}</MenuItem>)
    }

    return (
        <div className="">
            <Button variant="contained" color="secondary" onClick={() => setIsSelectOpen(true)}>
                {availableLangs[selectedLang].name}
            </Button>
            <Select
                id="i18n-select-field"
                labelId="i18n-select-label"
                className="text-white position-absolute invisible"
                style={{ left: 0, right: 0 }}
                IconComponent={() => ''}
                renderValue={() => ''}
                inputProps={{ className: 'invisible' }}
                value={selectedLang}
                open={isSelectOpen}
                onChange={(event) => dispatch(setLang(event.target.value))}
                onClose={() => setIsSelectOpen(false)}
            >
                {menuItems}
            </Select>
        </div>

    );
}
