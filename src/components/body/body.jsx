import './body.scss'

import FindDocument from './findDocument/findDocument';
import Possibilities from './possibilities/possibilities';
import GetDemo from './getDemo/getDemo';
import BeforeAfter from './beforeAfter/beforeAfter';
import ConectAi from './conectAi/conectAi';
import WeHelped from './weHelped/weHelped';

function Body() {
    return (
        <div className='body'>
            <div className='body__container'>
                <FindDocument />
            </div>
            <div className='body__container'>
                <Possibilities />
            </div>
            <div className="body__container body__container-colored">
                <GetDemo />
            </div>
            <div className='body__container'>
                <BeforeAfter />
            </div>
            <div className="body__container body__container-colored">
                <ConectAi />
            </div>
            <div className='body__container'>
                <WeHelped />
            </div>
        </div>
    )
}

export default Body;