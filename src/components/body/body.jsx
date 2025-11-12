import './body.scss'

import FindDocument from './findDocument/findDocument';
import Possibilities from './possibilities/possibilities';

function Body() {
    return (
        <div className='body'>
            <div className='body__container'>
                <FindDocument />
                <Possibilities />
            </div>
        </div>
    )
}

export default Body;