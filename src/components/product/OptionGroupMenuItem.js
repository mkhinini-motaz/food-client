import React from 'react';
import TranslateField from "../common/TranslateField";
import { Typography } from "@material-ui/core";
import MoneyFormatter from "../common/MoneyFormatter";

export default function OptionGroupMenuItem(props) {
    const { optionGroup } = props;
    const lastIndex = optionGroup.options.length -1;

    return (
        <div className={'p-2'}>
            <Typography variant="h3" component="h3" className="color_white font-weight-bold"  >
                <TranslateField value={optionGroup.name} />
            </Typography>
            <div className={"px-3"}>
                {optionGroup.options.map((option, index) => <Typography key={'menu_option_' + option.id} variant="h4" component="span" className="color_white font-weight-bold"  >
                    <TranslateField value={option.name} />
                    {! optionGroup.options_are_billable ? '' :
                        <Typography variant="h4" component="span" color="primary" className="font-weight-bold"  >
                            {' +'}<MoneyFormatter value={option.price}/>
                        </Typography>
                    }
                    {index === lastIndex ? '' : ', '}
                </Typography>)}
            </div>
        </div>
    );
};

