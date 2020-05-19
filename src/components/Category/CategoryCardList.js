import React from 'react';

import CategoryCard from './CategoryCard';
import { COMPONENT_SHOW_DELAY } from '../../constants';

export default function CategoryCardList(props) {
    let categoryCards = [];
    let showDelay = 0;
    for (let category of props.categories) {
        categoryCards.push((
            <CategoryCard key={'category-card-' + category.id} category={category} showDelay={showDelay} />
        ));
        showDelay += COMPONENT_SHOW_DELAY;
    }

    return (
        <div className="text-center">
            {categoryCards}
        </div>
    );
}
