import React from 'react';

import CategoryCard from '../components/Category/CategoryCard';

class Home extends React.Component {
    loop() {
        let a = [];
        const category = {
            id: 1,
            name: "nemo",
            description: "Quaerat tenetur delectus omnis autem esse praesentium excepturi quisquam dolorem enim incidunt.",
            photo: "https://www.napolike.it/wp-content/uploads/2019/05/pizza-napoli.jpg",
            shop_id: 1,
        };
        for (let i = 0; i < 100; i++) 
            a.push((
                <CategoryCard title={'title ' + i} image="https://www.napolike.it/wp-content/uploads/2019/05/pizza-napoli.jpg" category={category} />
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
