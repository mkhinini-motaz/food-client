import React from 'react';
import Card from '../components/Card';

class Home extends React.Component {
    loop() {
        let a = [];
        let actions = [ {text: 'action1'}, {text: 'action2'} ];
        actions = [];
        for (let i = 0; i < 100; i++) 
            a.push((
                <Card title={'title ' + i} image="https://www.napolike.it/wp-content/uploads/2019/05/pizza-napoli.jpg" text="Hallo, ich bin category, ich habe viele essen, Hallo, ich bin category, ich habe viele essen, Hallo, ich bin category, ich habe viele essen, Hallo, ich bin category, ich habe viele essen, Hallo, ich bin category, ich habe viele essen, Hallo, ich bin category, ich habe viele essen, Hallo, ich bin category, ich habe viele essen, Hallo, ich bin category, ich habe viele essen, Hallo, ich bin category, ich habe viele essen" actions={actions} />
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
