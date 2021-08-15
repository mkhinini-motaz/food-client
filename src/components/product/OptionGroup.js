import React, { useEffect } from 'react';
import { Typography } from "@material-ui/core";

import Option from "../cart/Option";
import TranslateField from "../common/TranslateField";
import { COLOR_PRIMARY, COMPONENT_SHOW_DELAY } from "../../constants";

export default function OptionGroup(props) {
    const optionsOutput = [];
    const optionsSelectedByDefault = [];
    let showDelay = props.showDelay;
    for (let option of props.optionGroup.options) {
        optionsOutput.push(<Option
            onChange={(isSelected) => props.onChange(option, isSelected)}
            onQuantityChange={(quantity) => props.onQuantityChange(option, quantity)}
            showDelay={showDelay}
            option={option}
            isSelected={!! props.defaultChoices.filter(element => element.id === option.id).length}
            isQuantifiable={!! props.optionGroup.options_are_quantifiable}
            key={'option_' + option.id}
        />);
        showDelay += COMPONENT_SHOW_DELAY;

        if (option.is_selected_by_default) {
            optionsSelectedByDefault.push(option);
        }
    }

    useEffect(() => {
        optionsSelectedByDefault.forEach(option => props.onChange(option, true));
    }, []);

    return (
        <div className="p-2 my-2" style={{ backgroundColor: '#f5f6f6', borderRadius: '15px', }}>
            <div className="text-center mx-2" style={{ backgroundColor: COLOR_PRIMARY, borderRadius: '15px', }}>
                <Typography variant="h4" component="h3" color="secondary">
                    <TranslateField value={props.optionGroup.name} />
                </Typography>
            </div>
            <div>
                {optionsOutput}
            </div>
        </div>
        );
}
