import React from 'react';
import Header from './Header';
import Animation from './Animation';
import SlideShow from './SlideShow';
class Home extends React.Component{

    constructor(){
        super();
        this.state={
            name:"Welcome to worldwide electronics store"
        }
    }

    render(){
        return(
            <React.Fragment>
                <Animation/>
                <SlideShow/>
            </React.Fragment>
        )
    }

}

export default Home;