import React from 'react';
import TranslateField from "../common/TranslateField";
import { Typography } from "@material-ui/core";
import MoneyFormatter from "../common/MoneyFormatter";
import { useSelector } from "react-redux";

export default function OptionGroupMenuItem(props) {
    const { optionGroup } = props;
    const lastIndex = optionGroup.options.length -1;
    const selectedLangWriteFrom = useSelector(state => state.I18nReducer.selectedLangWriteFrom);

    return (
        <div className={'p-2 text-' + selectedLangWriteFrom}>
            <Typography variant="h3" component="span" className="color_white font-weight-bold"  >
                <TranslateField value={optionGroup.name} />
            </Typography>
            <div className={"px-2"}>
                {optionGroup.name.fr === 'Sauce fromagère' ? '' :
                    optionGroup.options.map((option, index) => {
console.log({option});
                        if (option.name.fr === 'Sauce fromagère' || option.name.fr === 'Salade grillé') {
                            return '';
                        }
                        return (<Typography key={'menu_option_' + option.id} variant="h2" component="span" className="color_white font-weight-bold my-2"  >
                            <Typography variant="h3" component="span" className="color_white font-weight-bold d-inline"  >
                                <TranslateField value={option.name} />
                            </Typography>
                            {! option.price ? '' :
                                <Typography variant="h3" component="span" color="primary" className="font-weight-bold"  >
                                    {' +'}<MoneyFormatter value={option.price}/>
                                </Typography>
                            }
                            {index === lastIndex ? '' : ', '}
                        </Typography>);
                    })
                }
            </div>
        </div>
    );
};

