import { Link } from "react-router-dom";
import '../header/header.scss'
import '../header/header-mobile.scss'

function Header() {
    return (
        <div className="header">
            <div className="header__wrapper">
                <div className="header__left">
                    <Link className='header__logo'>
                        dewiar ai
                    </Link>
                    <Link className="header__memory">
                        Корпоративная память компании
                    </Link>
                </div>
                <div className="header__right">
                    <Link className="header__contacts">
                        Контакты
                    </Link>
                    <Link className="header__button">
                        Начнем
                    </Link>
                </div>
            </div>
        </div>
    )
}

export default Header;