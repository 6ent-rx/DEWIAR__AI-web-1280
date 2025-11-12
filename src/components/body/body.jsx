import './body.scss'

import FindDocument from './findDocument/findDocument';
import Possibilities from './possibilities/possibilities';
import GetDemo from './getDemo/getDemo';

function Body() {
    return (
        <div className='body'>
            <div className='body__container'>
                <FindDocument />
                <Possibilities />
            </div>
            <GetDemo />
            <div className='body__container'>

            </div>
        </div>
    )
}

export default Body;