import React from 'react';

class Home extends React.Component {
    loop() {
        let a = '';
        for (let i = 0; i < 1000; i++) 
            a += 'Hello hom page <br>'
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
