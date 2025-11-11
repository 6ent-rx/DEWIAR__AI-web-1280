import './body.scss'
import FindDocument from './findDocument/findDocument';

function Body() {
    return (
        <div className='body'>
            <div className='body__container'>
                <FindDocument />
            </div>
        </div>
    )
}

export default Body;