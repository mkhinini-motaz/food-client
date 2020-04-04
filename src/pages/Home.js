import React from 'react';

import CategoryCardList from '../components/Category/CategoryCardList';

class Home extends React.Component {
    loop() {
        let a = [];
        const categories = [];
        for (let i = 1; i < 100; i++) {
            categories.push({
                id: i,
                name: "nemo",
                description: "Quaerat tenetur delectus omnis autem esse praesentium excepturi quisquam dolorem enim incidunt.",
                photo: "https://www.napolike.it/wp-content/uploads/2019/05/pizza-napoli.jpg",
                shop_id: 1,
            });
        }

        a.push((
            <CategoryCardList categories={categories} />
        ));
        return a;
    }

    render() {
        return (
            <div className={'row'}>
                <div className={'col-12'}>
                    {this.loop()}
                </div>
            </div>
        );
    }
}

export default Home
