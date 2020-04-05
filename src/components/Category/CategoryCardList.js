import React from 'react';

import CategoryCard from './CategoryCard';

export default function CategoryCardList(props) {
    let categoryCards = [];
    for (let category of props.categories) {
        categoryCards.push((
            <CategoryCard key={'category-card-' + category.id} category={category} />
        ));
    }

    return (
        <div className="text-center">
            {categoryCards}
        </div>
    );
}
