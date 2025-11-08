import { Link } from "react-router-dom";
import '../header/header.scss'

function Header() {
    return (
        <div className="header">
            <div className="header__container">
                <div className="header__wrapper">
                    <div className="header__left">
                        <Link className='header__link'>
                            <div className="header__logo">dewiar ai</div>
                        </Link>
                        <Link className="header__link">
                            <div className="header__memory">Корпоративная память компании</div>
                        </Link>
                    </div>
                    <div className="header__right">
                        <Link className="header__link">
                            <div className="header__contacts">Контакты</div>
                        </Link>
                        <Link className="header__link">
                            <button className="header__button">Начнем</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header;